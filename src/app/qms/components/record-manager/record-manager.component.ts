import { Component, OnInit } from '@angular/core';
import { QmsService1, QmsRecord } from '../../services/qms.service1';

@Component({
  selector: 'app-record-manager',
  templateUrl: './record-manager.component.html',
  styleUrls: ['./record-manager.component.css']
})
export class RecordManagerComponent implements OnInit {
  collegeId: string = '';
  templates: string[] = [];
  selectedTemplate: string = '';
  records: QmsRecord[] = [];
  message: string = '';
  loadingTemplates = false;
  loadingRecords = false;
  deletingRecordId: number | null = null;

  displayedColumns: string[] = [
  'sno', 'authorId', 'riviewerId', 'approverId', 'fileHeader',
  'sentToRiviewDate', 'lastDateToRiview', 'templateName',
  'countNoOfRiview', 'countNoOfApproves', 'approvedOn', 'actions'
];

  constructor(private qmsService: QmsService1) {}

  ngOnInit(): void {}

  fetchTemplates(): void {
    if (!this.collegeId.trim()) {
      this.message = 'Please enter a college ID.';
      this.templates = [];
      return;
    }
    this.message = '';
    this.loadingTemplates = true;
    this.templates = [];
    this.selectedTemplate = '';
    this.records = [];
    
    this.qmsService.getTemplates(this.collegeId.trim()).subscribe({
      next: (templates) => {
        this.templates = templates;
        if (templates.length === 0) {
          this.message = 'No templates found for this college ID.';
        }
        this.loadingTemplates = false;
      },
      error: (err) => {
        this.message = 'Error fetching templates: ' + err.message;
        this.loadingTemplates = false;
      }
    });
  }

  onTemplateChange(): void {
    this.records = [];
    if (!this.selectedTemplate) return;

    this.loadingRecords = true;
    this.qmsService.getFiles(this.selectedTemplate).subscribe({
      next: (records) => {
        this.records = records;
        if (records.length === 0) {
          this.message = 'No records found for this template.';
        } else {
          this.message = '';
        }
        this.loadingRecords = false;
      },
      error: (err) => {
        this.message = 'Error fetching records: ' + err.message;
        this.loadingRecords = false;
      }
    });
  }

  deleteRecord(sno: number | undefined): void {
    if (!sno) return;

    if (!confirm('Are you sure you want to delete this record?')) {
      return;
    }

    this.deletingRecordId = sno;
    this.qmsService.deleteRecord(sno).subscribe({
      next: (response) => {
        this.message = 'Record deleted successfully.';
        // Refresh records after deletion
        this.records = this.records.filter(r => r.sno !== sno);
        this.deletingRecordId = null;
      },
      error: (err) => {
        this.message = 'Error deleting record: ' + err.message;
        this.deletingRecordId = null;
      }
    });
  }
}
