import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HubeauService {
  private baseUrl = 'https://hubeau.eaufrance.fr/api/v2/hydrometrie';

  constructor(private http: HttpClient) {}

  getStationsNearLocation(lat: number, lng: number, radius: number = 1.5): Observable<any> {
    return this.http.get(`${this.baseUrl}/referentiel/stations`, {
      params: {
        bbox: `${lng - radius},${lat - radius},${lng + radius},${lat + radius}`,
        format: 'json',
        size: '500'
      }
    });
  }

  // 👇 7 jours uniquement (max 1 mois)
  getObservationsTR(stationCode: string, startDate: string, endDate: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/observations_tr`, {
      params: {
        code_entite: stationCode,
        date_debut_obs: startDate,
        date_fin_obs: endDate,
        grandeur_hydro: 'H',
        format: 'json',
        size: '1000'
      }
    });
  }

 getObservationsElab(stationCode: string, startDate: string, endDate: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/obs_elab`, {
    params: {
      code_entite: stationCode,
      date_debut_obs_elab: startDate,
      date_fin_obs_elab: endDate,
      // 👇 pas de grandeur_hydro_elab !
      format: 'json',
      size: '1000'
    }
  });
}
}