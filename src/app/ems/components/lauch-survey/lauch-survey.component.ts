import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LaunchService, SurveyQuesdetail } from '../../services/launch.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-lauch-survey',
  templateUrl: './lauch-survey.component.html',
  styleUrls: ['./lauch-survey.component.css']
})
export class LauchSurveyComponent implements  OnInit{
surveyForm: FormGroup = this.fb.group({});
  surveys: SurveyQuesdetail[] = [];

  constructor(private fb: FormBuilder, private launchService: LaunchService,private router : Router) {}

  ngOnInit() {
    this.surveyForm = this.fb.group({
      surveyId: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
    });

    this.loadSurveys();
  }

  loadSurveys() {
    this.launchService.getSurveyList().subscribe({
      next: (data: SurveyQuesdetail[]) => {
        this.surveys = data;
        console.log('Surveys loaded:', data);
      },
      error: (err) => {
        console.error('Error loading survey list:', err);
        alert('Failed to load surveys');
      }
    });
  }

  onSubmit() {
    if (this.surveyForm.invalid) return this.router.navigate(['/ems/app-failed-transaction']);

    const surveyId = this.surveyForm.value.surveyId;
    alert("survey launched");
    return this.router.navigate(['/ems/start-survey']);
  }
}
