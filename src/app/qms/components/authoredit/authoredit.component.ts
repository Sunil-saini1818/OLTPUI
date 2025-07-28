import { Component, OnInit } from '@angular/core';
import { AuthoreditService, QmsRecord } from '../../services/authoredit.service';

@Component({
  selector: 'app-authoredit',
  templateUrl: './authoredit.component.html',
  styleUrls: ['./authoredit.component.css']
})
export class AuthoreditComponent implements OnInit {

  filterString: string = '';
  qmsRecords: QmsRecord[] = [];
  selectedRecord?: QmsRecord;
  message: string = '';

  constructor(private authoreditService: AuthoreditService) { }

  ngOnInit(): void {
    // Optionally load records initially
    // this.loadRecords();
  }

  loadRecords(): void {
    if (!this.filterString) {
      this.message = 'Please enter a filter string.';
      return;
    }
    this.authoreditService.getFiles(this.filterString).subscribe({
      next: records => {
        this.qmsRecords = records;
        this.message = records.length ? '' : 'No records found.';
      },
      error: err => {
        this.message = 'Error loading records: ' + err.message;
      }
    });
  }

  selectRecord(record: QmsRecord): void {
    this.selectedRecord = { ...record };  // clone object to edit safely
    this.message = '';
  }

  save(): void {
    if (!this.selectedRecord) {
      this.message = 'No record selected for update.';
      return;
    }
    this.authoreditService.toAuthor(this.selectedRecord).subscribe({
      next: res => {
        this.message = 'Record updated successfully: ' + res;
        this.loadRecords(); // Refresh list after update
        this.selectedRecord = undefined;
      },
      error: err => {
        this.message = 'Error updating record: ' + err.message;
      }
    });
  }

  cancel(): void {
    this.selectedRecord = undefined;
    this.message = '';
  }
}
