import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BridgeService } from '../../core/services/bridge';

@Component({
  selector: 'app-add-bridge',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-bridge.html',
  styleUrl: './add-bridge.scss'
})
export class AddBridgeComponent {
  @Output() bridgeCreated = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  newBridge = {
    bridge_id: '',
    name: '',
    latitude: 0,
    longitude: 0
  };

  constructor(private bridgeService: BridgeService) {}

  createBridge(): void {
    if (!this.newBridge.bridge_id || !this.newBridge.name || !this.newBridge.latitude || !this.newBridge.longitude) {
      return;
    }

    const location = this.bridgeService.formatLocation(
      this.newBridge.latitude,
      this.newBridge.longitude
    );

    this.bridgeService.createBridge({
      bridge_id: this.newBridge.bridge_id,
      name: this.newBridge.name,
      location
    }).subscribe({
      next: () => {
        this.bridgeCreated.emit();
        this.resetForm();
      },
      error: (err) => {
        console.error('Erreur création:', err);
        this.bridgeCreated.emit(); 
      }
    });
  }

  resetForm(): void {
    this.newBridge = {
      bridge_id: '',
      name: '',
      latitude: 0,
      longitude: 0
    };
  }
}