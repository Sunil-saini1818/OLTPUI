import { Component, OnInit } from '@angular/core';
// import { SurveyService,SurveyQuesdetail } from '../../services/approved.service';
import { ApprovedService,SurveyQuesdetail } from '../../services/approved.service';

@Component({
  selector: 'app-approved-paper',
  templateUrl: './approved-paper.component.html',
  styleUrls: ['./approved-paper.component.css']
})
export class ApprovedPapersComponent implements OnInit {

  displayedColumns: string[] = ['surveyId', 'conductorId', 'dateOfCreation', 'dateOfApproval', 'fileName', 'surveyName', 'status', 'componentName', 'assignid'];
  dataSource: SurveyQuesdetail[] = [];

  constructor(private surveyService: ApprovedService) { }

  ngOnInit(): void {
    this.surveyService.getSurveyList().subscribe({
      next: (data) => {
        this.dataSource = data.map(item => ({
          ...item,
          // convert string dates to Date objects if needed
          dateOfCreation: new Date(item.dateOfCreation),
          dateOfApproval: new Date(item.dateOfApproval)
        }));
      },
      error: (err) => {
        console.error('Error fetching survey list', err);
      }
    });
  }
}
