import { Component } from '@angular/core';
import { StatusSarService, MarksInfoDTO } from '../../services/status-sar.service';

@Component({
  selector: 'app-status-sar',
  templateUrl: './status-sar.component.html',
  styleUrls: ['./status-sar.component.css']
})
export class StatusSarComponent {
  templateId!: number;  // user input
  marksInfoList: MarksInfoDTO[] = [];
  displayedColumns: string[] = ['recordId', 'marksAwarded', 'marksQuoted', 'status'];
  isLoading = false;
  error: string | null = null;

  constructor(private statusSarService: StatusSarService) {}

  fetchMarksInfo(): void {
    if (!this.templateId || this.templateId <= 0) {
      this.error = 'Please enter a valid Template ID';
      this.marksInfoList = [];
      return;
    }
    this.error = null;
    this.isLoading = true;

    this.statusSarService.getMarksInfoByTemplateId(this.templateId).subscribe({
      next: (data) => {
        this.marksInfoList = data;
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Error loading data';
        this.isLoading = false;
        this.marksInfoList = [];
      }
    });
  }
}


