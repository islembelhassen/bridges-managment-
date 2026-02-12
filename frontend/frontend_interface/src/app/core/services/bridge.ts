import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Bridge {
  bridge_id: string;
  name: string;
  location: string;
}

@Injectable({ providedIn: 'root' })
export class BridgeService {
  private apiUrl = 'http://127.0.0.1:8000/bridges/api/';

  constructor(private http: HttpClient) {}

  // GET tous les ponts
  getBridges(): Observable<Bridge[]> {
    return this.http.get<Bridge[]>(this.apiUrl);
  }

  // GET un pont par ID
  getBridgeById(id: string): Observable<Bridge> {
    return this.http.get<Bridge>(`${this.apiUrl}${id}/`);
  }

  // POST créer un pont
  createBridge(bridge: Partial<Bridge>): Observable<Bridge> {
    return this.http.post<Bridge>(this.apiUrl, bridge);
  }

  // PUT modifier un pont
  updateBridge(id: string, bridge: Partial<Bridge>): Observable<Bridge> {
    return this.http.put<Bridge>(`${this.apiUrl}${id}/`, bridge);
  }

  // DELETE supprimer un pont
  deleteBridge(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`);
  }

  // Parse "SRID=4326;POINT (7.24 43.69)" → { lat, lng }
  parseLocation(location: string): { lat: number; lng: number } {
    const match = location.match(/POINT \(([^ ]+) ([^ )]+)\)/);
    if (!match) return { lat: 0, lng: 0 };
    return {
      lng: parseFloat(match[1]),
      lat: parseFloat(match[2])
    };
  }

  // Inverse : { lat, lng } → "SRID=4326;POINT (lng lat)"
  formatLocation(lat: number, lng: number): string {
    return `SRID=4326;POINT (${lng} ${lat})`;
  }
}