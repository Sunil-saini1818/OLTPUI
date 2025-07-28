import { Component } from '@angular/core';
import { JournalService } from '../../services/journal.service';
import { JournalSubscription } from '../../models/journal-subscription';
@Component({
  selector: 'app-view-journal',
  templateUrl: './view-journal.component.html',
  styleUrls: ['./view-journal.component.css']
})
export class ViewJournalComponent {
 journals: JournalSubscription[] = [];
  displayedColumns: string[] = ['vendorId', 'journalName', 'journalType', 'subscriptionStart', 'subscriptionEnd'];
  collegeId = 'skit';  // or bind from input

  errorMessage: string = '';

  constructor(private journalService: JournalService) {}

  ngOnInit(): void {
    this.loadJournals();
  }

  loadJournals(): void {
    this.journalService.getJournalList(this.collegeId).subscribe({
      next: (data) => {
        this.journals = data;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error loading journals';
      }
    });
  }
}
