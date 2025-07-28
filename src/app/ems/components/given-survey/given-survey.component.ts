import { Component, OnInit, ViewChild } from '@angular/core';
import { SurveyService,SurveyQuesBank } from '../../services/survey.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';  // optional
import { MatSort } from '@angular/material/sort';            // optional

@Component({
  selector: 'app-given-survey',
  templateUrl: './given-survey.component.html',
  styleUrls: ['./given-survey.component.css']
})
export class GivenSurveyComponent implements OnInit {
 displayedColumns: string[] = ['qid', 'question', 'option1', 'option2', 'option3', 'option4', 'option5'];
  // columns jo dikhane hain
  dataSource = new MatTableDataSource<SurveyQuesBank>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;  // optional
  @ViewChild(MatSort) sort!: MatSort;                  // optional

  constructor(private surveyService: SurveyService) {}

  ngOnInit() {
    this.surveyService.getQuestions().subscribe((data: SurveyQuesBank[]) => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;  // optional
      this.dataSource.sort = this.sort;            // optional
    });
  }
}
