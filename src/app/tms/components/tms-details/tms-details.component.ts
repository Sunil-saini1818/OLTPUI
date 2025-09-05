import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TmsService } from '../../services/tms.service';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-tms-details',
  templateUrl: './tms-details.component.html',
  styleUrls: ['./tms-details.component.css']
})
export class TmsDetailsComponent implements AfterViewInit {
  tmsDetails: any;
  errorMessage: string | null = null;
  chartError: string | null = null;
  @ViewChild('tmsChart', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private tmsService: TmsService, private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit() {
    this.loadTmsDetails();
  }

  loadTmsDetails() {
    this.tmsService.getTmsDetails().subscribe(
      data => {
        console.log('Fetched TMS details:', data);
        this.tmsDetails = data;
        this.errorMessage = null;
        this.cdr.detectChanges();
        console.log('DOM updated after tmsDetails set, checking canvas...');
        this.tryRenderChart();
      },
      error => {
        console.error('Error fetching TMS details:', error);
        this.errorMessage = 'Failed to load TMS details. Please try again later.';
      }
    );
  }

  tryRenderChart(attempts = 5, delay = 100) {
    if (attempts === 0) {
      this.chartError = 'Unable to render chart: Canvas element not found.';
      console.error('Failed to render chart after retries: chartCanvas still unavailable');
      this.cdr.detectChanges();
      return;
    }

    // Try ViewChild first
    let canvasElement = this.chartCanvas?.nativeElement;
    if (!canvasElement) {
      // Fallback: Query DOM manually
      canvasElement = document.getElementById('tmsChart') as HTMLCanvasElement;
      console.log('Fallback DOM query for tmsChart:', canvasElement);
    }

    if (this.tmsDetails && canvasElement) {
      this.renderChart(canvasElement);
    } else {
      console.warn(`Chart render attempt ${6 - attempts}: waiting for chartCanvas`, {
        tmsDetails: this.tmsDetails,
        chartCanvas: this.chartCanvas,
        canvasById: document.getElementById('tmsChart')
      });
      setTimeout(() => {
        this.cdr.detectChanges();
        this.tryRenderChart(attempts - 1, delay * 2);
      }, delay);
    }
  }

  renderChart(canvas: HTMLCanvasElement) {
    if (!this.tmsDetails || !canvas) {
      console.warn('Chart not rendered: tmsDetails or canvas missing', {
        tmsDetails: this.tmsDetails,
        canvas: canvas
      });
      this.chartError = 'Unable to render chart: Data or canvas unavailable.';
      this.cdr.detectChanges();
      return;
    }

    try {
      new Chart(canvas, {
        type: 'bar',
        data: {
          labels: ['Vehicles', 'Routes', 'Students', 'Faculty'],
          datasets: [{
            label: 'TMS Details',
            data: [
              this.tmsDetails.vehicleReg || 0,
              this.tmsDetails.numberOfRoute || 0,
              this.tmsDetails.numberOfStudents || 0,
              this.tmsDetails.numberOfFaculty || 0
            ],
            backgroundColor: [
              'rgba(75, 192, 192, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(255, 206, 86, 0.6)',
              'rgba(153, 102, 255, 0.6)'
            ],
            borderColor: [
              'rgba(75, 192, 192, 1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(153, 102, 255, 1)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Count'
              }
            },
            x: {
              title: {
                display: true,
                text: 'Categories'
              }
            }
          },
          plugins: {
            legend: {
              display: false
            }
          }
        }
      });
      this.chartError = null;
    } catch (e) {
      console.error('Chart rendering error:', e);
      this.chartError = 'Error rendering chart. Please try again.';
      this.cdr.detectChanges();
    }
  }

  ngAfterViewInit() {
    if (this.tmsDetails && this.chartCanvas) {
      this.renderChart(this.chartCanvas.nativeElement);
    }
  }

  gotoHomePage() {
    // Implement navigation logic
    // this.router.navigate(['homeMainConsole/tms/tms-detail']);
  }

  gotoOtherInquiry() {
    // Implement navigation logic
    this.router.navigate(['/']);
  }
}