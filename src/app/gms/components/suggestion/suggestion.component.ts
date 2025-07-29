import { Component } from '@angular/core';
import { SuggestionService } from '../../services/suggestion.service';
@Component({
  selector: 'app-suggestion',
  templateUrl: './suggestion.component.html',
  styleUrls: ['./suggestion.component.css']
})
export class SuggestionComponent {
departments: string[] = ['CSE', 'ECE', 'EEE', 'MECH','IT', 'CIVIL']; // Replace with actual list if needed
  selectedDept: string = '';
  suggestionList: any[] = [];
  activeList: any[] = [];
  closedList: any[] = [];

  constructor(private suggestionService: SuggestionService) {}

  onDepartmentChange(dept: string) {
    this.selectedDept = dept;

    this.suggestionService.getAllSuggestionsByDept(dept).subscribe(data => {
      this.suggestionList = data;
    });

    this.suggestionService.getSuggestionsByStatusAndDept(dept, 'open').subscribe(data => {
      this.activeList = data;
    });

    this.suggestionService.getSuggestionsByStatusAndDept(dept, 'pending').subscribe(data => {
      this.closedList = data;
    });
  }
}

