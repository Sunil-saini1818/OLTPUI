import { Component } from '@angular/core';
import { NotigicationService,Survey } from '../../services/notigication.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent {
  surveys: Survey[] = [];
  status = 'UNAPPROVED';  // default filter status

  constructor(private surveyService: NotigicationService, private router: Router) {}

  ngOnInit(): void {
    this.loadSurveys();
  }

  loadSurveys() {
    this.surveyService.getSurveysByStatus(this.status).subscribe({
      next: (data) => this.surveys = data,
      error: (err) => console.error('Error loading surveys', err)
    });
  }

  approveSurvey(surveyId: number) {
    // Navigate to approval page or call approval API
    this.router.navigate(['/show-survey-paper', surveyId]);
  }
}
