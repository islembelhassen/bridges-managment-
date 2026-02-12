export interface Station {
  code_station: string;
  libelle_station: string;
  longitude_station: number;
  latitude_station: number;
  en_service: boolean;
  libelle_cours_eau: string;
  libelle_commune: string;
  libelle_departement: string;
  libelle_region: string;
  code_departement: string;
  date_ouverture_station: string;
  date_fermeture_station: string;
  type_station: string;
}