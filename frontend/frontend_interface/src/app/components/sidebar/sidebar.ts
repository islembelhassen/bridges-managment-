import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Station } from '../../models/station';
import { BridgeService, Bridge } from '../../core/services/bridge';
import { ChartComponent } from '../chart/chart';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [ChartComponent, FormsModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class SidebarComponent {
  @Input() selectedStation: Station | null = null;
  @Input() selectedBridge: Bridge | null = null;
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() bridgeUpdated = new EventEmitter<void>(); 
  @Output() bridgeError = new EventEmitter<void>();
  @Output() bridgeDeleted = new EventEmitter<void>();


  editMode = false;
  editedBridge: Partial<Bridge> = {};
  editedLat = 0;
  editedLng = 0;

  constructor(private bridgeService: BridgeService) {}

  // MODE ÉDITION PONT
  enableEdit(): void {
    if (!this.selectedBridge) return;
    
    this.editMode = true;
    this.editedBridge = { ...this.selectedBridge };
    
    // Parse la localisation pour édition
    const coords = this.bridgeService.parseLocation(this.selectedBridge.location);
    this.editedLat = coords.lat;
    this.editedLng = coords.lng;
  }

  cancelEdit(): void {
    this.editMode = false;
    this.editedBridge = {};
  }


saveBridge(): void {
  if (!this.selectedBridge?.bridge_id) return;

  this.editedBridge.location = this.bridgeService.formatLocation(
    this.editedLat,
    this.editedLng
  );

  this.bridgeService.updateBridge(this.selectedBridge.bridge_id, this.editedBridge).subscribe({
    next: (updated) => {
      this.selectedBridge = updated;
      this.editMode = false;
      this.bridgeUpdated.emit();  // 👈
    },
    error: () => {
      this.bridgeError.emit();  // 👈
    }
  });
}

deleteBridge(): void {
  if (!this.selectedBridge?.bridge_id) return;

  this.bridgeService.deleteBridge(this.selectedBridge.bridge_id).subscribe({
    next: () => {
      this.bridgeDeleted.emit();  
      this.closeSidebar.emit();
    },
    error: () => {
      this.bridgeError.emit(); 
    }
  });
}

getCoordinates(): { lat: number; lng: number } {
  if (!this.selectedBridge?.location) return { lat: 0, lng: 0 };
  return this.bridgeService.parseLocation(this.selectedBridge.location);
}
}