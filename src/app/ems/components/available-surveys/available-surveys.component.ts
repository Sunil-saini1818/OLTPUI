import { Component, OnInit } from '@angular/core';
import { AvailableService, Survey } from '../../services/available.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-available-surveys',
  templateUrl: './available-surveys.component.html',
  styleUrls: ['./available-surveys.component.css']
})
export class AvailableSurveysComponent implements OnInit {
  surveys: Survey[] = [];
  displayedColumns: string[] = ['surveyName'];

  constructor(private surveyService: AvailableService,private router : Router ) {}

  ngOnInit(): void {
    this.surveyService.getSurveyList().subscribe(
      data => this.surveys = data,
      err => console.error(err)
    );
  }

  onRowClick(survey: Survey) {
    
    console.log('Selected Survey:', survey);
    this.router.navigate(['/ems/show_surveyPaper']);
  }
}
