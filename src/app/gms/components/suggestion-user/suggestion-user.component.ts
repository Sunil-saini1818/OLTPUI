/*import { Component } from '@angular/core';
import { SuggestionUserService } from '../../services/suggestion-user.service';

@Component({
  selector: 'app-suggestion-user',
  templateUrl: './suggestion-user.component.html',
  styleUrls: ['./suggestion-user.component.css']
})
export class SuggestionUserComponent {
 department = '';
  suggestionId = '';
  reminder = 0;

  totalSuggestions = 0;
  activeSuggestions = 0;
  closedSuggestions = 0;

  descriptions: any[] = [];

  constructor(private suggestionService: SuggestionUserService) {}

  fetchSuggestions() {
    this.suggestionService.getSuggestionsByDept(this.department).subscribe(data => {
      this.totalSuggestions = data.length;
    });

    this.suggestionService.getSuggestionsByStatusAndDept(this.department, 'open').subscribe(data => {
      this.activeSuggestions = data.length;
    });

    this.suggestionService.getSuggestionsByStatusAndDept(this.department, 'pending').subscribe(data => {
      this.closedSuggestions = data.length;
    });
  }

  generateReminder() {
    this.suggestionService.updateReminder(this.suggestionId, this.reminder).subscribe(response => {
      alert('Reminder Updated: ' + response);
    });
  }

  getDescription() {
    this.suggestionService.getDescriptionsBySuggestionId(this.suggestionId).subscribe(data => {
      this.descriptions = data;
    });
  }
}
*/
import { Component } from '@angular/core';
import { SuggestionUserService } from '../../services/suggestion-user.service';

@Component({
  selector: 'app-suggestion-user',
  templateUrl: './suggestion-user.component.html',
  styleUrls: ['./suggestion-user.component.css']
})
export class SuggestionUserComponent {
  department = '';
  suggestionId = '';
  reminder = 0;

  totalSuggestions = 0;
  activeSuggestions = 0;
  closedSuggestions = 0;

  descriptions: any[] = [];

  constructor(private suggestionService: SuggestionUserService) {}

  fetchSuggestions() {
    this.suggestionService.getSuggestionsByDept(this.department).subscribe(data => {
      console.log('Total Suggestions:', data);
      this.totalSuggestions = data.length;
    });

    this.suggestionService.getSuggestionsByStatusAndDept(this.department, 'open').subscribe(data => {
      console.log('Active Suggestions:', data);
      this.activeSuggestions = data.length;
    });

    this.suggestionService.getSuggestionsByStatusAndDept(this.department, 'pending').subscribe(data => {
      console.log('Closed Suggestions:', data);
      this.closedSuggestions = data.length;
    });
  }

  generateReminder() {
    this.suggestionService.updateReminder(this.suggestionId, this.reminder).subscribe(response => {
      alert('Reminder Updated: ' + response);
      console.log('Reminder update response:', response);
    });
  }

  getDescription() {
    this.suggestionService.getDescriptionsBySuggestionId(this.suggestionId).subscribe(data => {
      this.descriptions = data;
      console.log('Fetched descriptions:', data);
    });
  }
}
