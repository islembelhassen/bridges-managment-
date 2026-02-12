import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import * as L from 'leaflet';
import { HubeauService } from '../../core/services/hubeau';
import { BridgeService } from '../../core/services/bridge';
import { Station } from '../../models/station';
import { SearchBarComponent } from '../search-bar/search-bar';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [SearchBarComponent],
  templateUrl: './map.html',
  styleUrl: './map.scss'
})
export class MapComponent implements OnInit {
  @Output() stationSelected = new EventEmitter<Station>();
  @Output() bridgeSelected = new EventEmitter<any>();
  @Output() addBridgeRequested = new EventEmitter<void>();
  @Output() searchNotification = new EventEmitter<{ message: string; type: 'success' | 'error' }>();  // 👈


  onSearchNotification(notification: { message: string; type: 'success' | 'error' }): void {
    this.searchNotification.emit(notification); 
  }

  private map!: L.Map;
  private stationLayer = L.layerGroup();
  private bridgeLayer = L.layerGroup();

  stations: Station[] = [];
  showNonOperational = true;

  // Nice par défaut
  private centerLat = 43.7102;
  private centerLng = 7.2620;

  private operationalIcon = L.divIcon({
    className: '',
    html: `<div style="background:#22c55e;width:14px;height:14px;
           border-radius:50%;border:2px solid white;
           box-shadow:0 0 4px rgba(0,0,0,0.5)"></div>`
  });

  private nonOperationalIcon = L.divIcon({
    className: '',
    html: `<div style="background:#ef4444;width:14px;height:14px;
           border-radius:50%;border:2px solid white;
           box-shadow:0 0 4px rgba(0,0,0,0.5)"></div>`
  });

  private bridgeIcon = L.divIcon({
    className: '',
    html: `<div style="background:#f59e0b;width:16px;height:16px;
           border-radius:3px;border:2px solid white;
           box-shadow:0 0 4px rgba(0,0,0,0.5)"></div>`
  });

  constructor(
    private hubeauService: HubeauService,
    private bridgeService: BridgeService
  ) {}

  ngOnInit(): void {
    this.initMap();
    this.detectLocation();  // 👈 géolocalisation d'abord
  }

  private initMap(): void {
    // Initialiser la carte sur Nice par défaut
    this.map = L.map('map').setView([this.centerLat, this.centerLng], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.stationLayer.addTo(this.map);
    this.bridgeLayer.addTo(this.map);
  }

  private detectLocation(): void {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // ✅ Géolocalisation réussie
          this.centerLat = position.coords.latitude;
          this.centerLng = position.coords.longitude;

          console.log(`📍 Position détectée: ${this.centerLat}, ${this.centerLng}`);

          // Recentrer la carte sur la position réelle
          this.map.setView([this.centerLat, this.centerLng], 12);

          // Ajouter un marker de position
          this.addUserLocationMarker();

          // Charger les données autour de la position
          this.loadStations();
          this.loadBridges();
        },
        (error) => {
          // ❌ Géolocalisation refusée ou indisponible → Nice par défaut
          console.warn('Géolocalisation non disponible, utilisation de Nice par défaut:', error.message);
          this.loadStations();
          this.loadBridges();
        },
        {
          timeout: 5000,          // attendre max 5 secondes
          maximumAge: 60000,      // accepter une position vieille de 1 minute
          enableHighAccuracy: true
        }
      );
    } else {
      // Navigateur ne supporte pas la géolocalisation
      console.warn('Géolocalisation non supportée, utilisation de Nice par défaut');
      this.loadStations();
      this.loadBridges();
    }
  }

  private addUserLocationMarker(): void {
    const userIcon = L.divIcon({
      className: '',
      html: `
        <div style="
          background:#3b82f6;
          width:16px;height:16px;
          border-radius:50%;
          border:3px solid white;
          box-shadow:0 0 0 3px rgba(59,130,246,0.4)">
        </div>`,
    });

    L.marker([this.centerLat, this.centerLng], { icon: userIcon })
      .bindTooltip('📍 Votre position')
      .addTo(this.map);
  }

  loadStations(): void {
    this.hubeauService
      .getStationsNearLocation(this.centerLat, this.centerLng)
      .subscribe({
        next: (res) => {
          this.stations = res.data;
          this.renderStations();
        },
        error: (err) => console.error('Erreur chargement stations', err)
      });
  }

  renderStations(): void {
    this.stationLayer.clearLayers();

    const toShow = this.showNonOperational
      ? this.stations
      : this.stations.filter(s => s.en_service);

    toShow.forEach(station => {
      if (!station.latitude_station || !station.longitude_station) return;

      const icon = station.en_service
        ? this.operationalIcon
        : this.nonOperationalIcon;

      const marker = L.marker(
        [station.latitude_station, station.longitude_station],
        { icon }
      );
      marker.bindTooltip(station.libelle_station);
      marker.on('click', () => this.stationSelected.emit(station));
      this.stationLayer.addLayer(marker);
    });
  }

  toggleNonOperational(): void {
    this.showNonOperational = !this.showNonOperational;
    this.renderStations();
  }


// Dans loadBridges()
loadBridges(): void {
    this.bridgeService.getBridges().subscribe({
      next: (bridges) => {
        bridges.forEach(bridge => {
          const { lat, lng } = this.bridgeService.parseLocation(bridge.location);
          const marker = L.marker([lat, lng], { icon: this.bridgeIcon });
          marker.bindTooltip(bridge.name);
          marker.on('click', () => this.bridgeSelected.emit(bridge));  // 👈
          this.bridgeLayer.addLayer(marker);
        });
      },
      error: (err) => console.error('Erreur chargement ponts', err)
    });
  }

  openAddBridge(): void {
    this.addBridgeRequested.emit();
  }
  

  onSearchResult(result: { type: 'station' | 'bridge'; data: any }): void {
    if (result.type === 'station') {
      const station = result.data;

      // Centrer la carte sur la station
      this.map.setView([station.latitude_station, station.longitude_station], 14);

      // Émettre la sélection
      this.stationSelected.emit(station);

      // Ajouter un marker temporaire qui pulse
      const pulsingIcon = L.divIcon({
        className: '',
        html: `<div style="
          width: 30px; height: 30px;
          background: #3b82f6;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
          animation: pulse 1.5s infinite;
        "></div>
        <style>
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
            100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
          }
        </style>`
      });

      const tempMarker = L.marker(
        [station.latitude_station, station.longitude_station],
        { icon: pulsingIcon }
      ).addTo(this.map);

      // Supprimer après 3 secondes
      setTimeout(() => tempMarker.remove(), 3000);

    } else if (result.type === 'bridge') {
      const bridge = result.data;
      const coords = this.bridgeService.parseLocation(bridge.location);

      // Centrer la carte sur le pont
      this.map.setView([coords.lat, coords.lng], 14);

      // Émettre la sélection
      this.bridgeSelected.emit(bridge);

      // Marker pulsant
      const pulsingIcon = L.divIcon({
        className: '',
        html: `<div style="
          width: 30px; height: 30px;
          background: #f59e0b;
          border-radius: 3px;
          border: 3px solid white;
          box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.7);
          animation: pulse 1.5s infinite;
        "></div>
        <style>
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(245, 158, 11, 0); }
            100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0); }
          }
        </style>`
      });

      const tempMarker = L.marker([coords.lat, coords.lng], { icon: pulsingIcon }).addTo(this.map);
      setTimeout(() => tempMarker.remove(), 3000);
    }
    
  }
  
}
