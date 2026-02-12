import { Component, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HubeauService } from '../../core/services/hubeau';
import { BridgeService } from '../../core/services/bridge';
import { timeout, catchError, of } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss'
})
export class SearchBarComponent {
  @Output() resultFound = new EventEmitter<{ type: 'station' | 'bridge'; data: any }>();
  @Output() searchNotification = new EventEmitter<{ message: string; type: 'success' | 'error' }>();  // 👈

  searchQuery = '';
  isSearching = false;
  noResults = false;

  constructor(
    private hubeauService: HubeauService,
    private bridgeService: BridgeService,
    private cdr: ChangeDetectorRef  // 👈 Ajout
  ) {}

  search(): void {
    const query = this.searchQuery.trim();
    if (!query) return;

    this.isSearching = true;
    this.cdr.detectChanges();  // 👈 Force la mise à jour

    this.bridgeService.getBridges()
      .pipe(
        timeout(10000),
        catchError(err => {
          this.searchNotification.emit({
            message: "Erreur lors de la recherche des ponts",
            type: 'error'
          });
          return of([]);
        })
      )
      .subscribe({
        next: (bridges: any) => {
          const bridgeList = Array.isArray(bridges) ? bridges : [];
          const bridge = bridgeList.find((b: any) =>
            b.bridge_id?.toLowerCase().includes(query.toLowerCase()) ||
            b.name?.toLowerCase().includes(query.toLowerCase())
          );

          if (bridge) {
            this.finishSearch(true);
            this.resultFound.emit({ type: 'bridge', data: bridge });
            this.searchQuery = '';
            return;
          }
          this.searchInStations(query);
        }
      });
  }

  private searchInStations(query: string): void {
    this.hubeauService.getStationsNearLocation(46.5, 2.5, 10)
      .pipe(
        timeout(10000),
        catchError(err => {
          this.searchNotification.emit({
            message: "Erreur lors de la recherche des stations",
            type: 'error'
          });
          return of({ data: [] });
        })
      )
      .subscribe({
        next: (res: any) => {

          const station = res.data?.find((s: any) =>
            s.code_station?.toLowerCase().includes(query.toLowerCase()) ||
            s.libelle_station?.toLowerCase().includes(query.toLowerCase())
          );

          if (station) {
            this.finishSearch(true);
            this.resultFound.emit({ type: 'station', data: station });
            this.searchQuery = '';
          } else {
            this.finishSearch(false);
            this.searchNotification.emit({  // 👈
              message: `Aucun résultat pour "${query}"`,
              type: 'error'
            });
          }
        }
      });
  }

  private finishSearch(found: boolean): void {
    
    this.isSearching = false;
    this.cdr.detectChanges(); 
    if (!found) {
      this.noResults = true;
      this.cdr.detectChanges();  
      
      setTimeout(() => {
        this.noResults = false;
        this.cdr.detectChanges();  
      }, 3000);
    }
  }
}