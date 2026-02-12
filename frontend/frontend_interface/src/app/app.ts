import { Component } from '@angular/core';
import { MapComponent } from './components/map/map';
import { SidebarComponent } from './components/sidebar/sidebar';
import { AddBridgeComponent } from './components/add-bridge/add-bridge';
import { Station } from './models/station';
import { Bridge } from './core/services/bridge';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MapComponent, SidebarComponent, AddBridgeComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  selectedStation: Station | null = null;
  selectedBridge: Bridge | null = null;
  sidebarVisible = false;
  showAddBridge = false;

  // Notifications
  notification: { message: string; type: 'success' | 'error' } | null = null;


  constructor(private cdr: ChangeDetectorRef) {}

  onStationSelected(station: Station): void {
    this.selectedStation = station;
    this.selectedBridge = null;
    this.showAddBridge = false;
    this.sidebarVisible = true;
  }

  onBridgeSelected(bridge: Bridge): void {
    this.selectedBridge = bridge;
    this.selectedStation = null;
    this.showAddBridge = false;
    this.sidebarVisible = true;
  }

  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }

  openAddBridge(): void {
    this.selectedStation = null;
    this.selectedBridge = null;
    this.showAddBridge = true;
    this.sidebarVisible = true;
  }

  closeSidebar(): void {
    this.sidebarVisible = false;
    this.selectedStation = null;
    this.selectedBridge = null;
    this.showAddBridge = false;
  }

  onBridgeUpdated(type: 'created' | 'updated' | 'deleted'): void {
    const messages = {
      created: 'Pont créé avec succès',
      updated: 'Pont mis à jour avec succès',
      deleted: 'Pont supprimé avec succès'
    };

    this.showNotification(messages[type], 'success');
    
    // Rafraîchir la carte après 1 seconde
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }

  onBridgeError(type: 'created' | 'updated' | 'deleted'): void {
    const messages = {
      created: 'Erreur lors de la création du pont',
      updated: 'Erreur lors de la mise à jour du pont',
      deleted: 'Erreur lors de la suppression du pont'
    };

    this.showNotification(messages[type], 'error');
  }

  showNotification(message: string, type: 'success' | 'error'): void {
  this.notification = { message, type };
  this.cdr.detectChanges(); // 🔥 important

  setTimeout(() => {
    this.notification = null;
    this.cdr.detectChanges(); // 🔥 important
  }, 3000);
}

}