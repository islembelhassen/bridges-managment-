import { Component, Input, OnChanges, ViewChild, ElementRef } from '@angular/core';
import { HubeauService } from '../../core/services/hubeau';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

type Period = '7j' | '1m' | '1an';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent implements OnChanges {
  @Input() stationCode!: string;
  @ViewChild('waterChart') canvasRef!: ElementRef<HTMLCanvasElement>; // 👈

  selectedPeriod: Period = '7j';
  isLoading = false;
  noData = false;

  private chartInstance?: Chart;

  constructor(private hubeauService: HubeauService) {}

  ngOnChanges(): void {
    if (this.stationCode) {
      setTimeout(() => this.loadChart(), 0);
    }
  }

  selectPeriod(period: Period): void {
    this.selectedPeriod = period;
    setTimeout(() => this.loadChart(), 0);
  }

  getDateRange(): { start: string; end: string } {
    const today = new Date();
    const start = new Date();

    if (this.selectedPeriod === '7j') {
      start.setDate(today.getDate() - 7);
    } else if (this.selectedPeriod === '1m') {
      start.setMonth(today.getMonth() - 1);
    } else if (this.selectedPeriod === '1an') {
      start.setFullYear(today.getFullYear() - 1);
    }

    return {
      start: start.toISOString().split('T')[0],
      end: today.toISOString().split('T')[0]
    };
  }

  loadChart(): void {
    if (!this.canvasRef?.nativeElement) return;

    this.isLoading = true;
    this.noData = false;

    const { start, end } = this.getDateRange();

    const request$ = this.selectedPeriod === '7j'
      ? this.hubeauService.getObservationsTR(this.stationCode, start, end)
      : this.hubeauService.getObservationsElab(this.stationCode, start, end);

    request$.subscribe({
      next: (res) => {
  this.isLoading = false;
  const data = res.data;

  if (!data || data.length === 0) {
    this.noData = true;
    if (this.chartInstance) this.chartInstance.destroy();
    return;
  }

  const labels = data.map((d: any) => {
    const dateStr = d.date_obs ?? d.date_obs_elab; // 👈
    return new Date(dateStr).toLocaleDateString('fr-FR');
  });

  const values = data.map((d: any) =>
    d.resultat_obs ?? d.resultat_obs_elab // 👈
  );

  if (this.chartInstance) this.chartInstance.destroy();

  this.chartInstance = new Chart(this.canvasRef.nativeElement, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Niveau d\'eau (mm)',
        data: values,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: this.selectedPeriod === '1an' ? 0 : 3,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: {
            maxTicksLimit: 8,
            font: { size: 10 }
          }
        },
        y: {
          title: { display: true, text: 'Niveau (mm)' }
        }
      }
    }
  });
},
      error: (err) => {
        this.isLoading = false;
        this.noData = true;
        console.error('Erreur API:', err.error?.message);
      }
    });
  }
}