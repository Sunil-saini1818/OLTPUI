import { Component, OnInit } from '@angular/core';
import { ViewAdviseService, AdviserRegistration } from '../../services/view-advise.service';

@Component({
  selector: 'app-view-adviser',
  templateUrl: './view-adviser.component.html',
  styleUrls: ['./view-adviser.component.css']
})
export class ViewAdviserComponent implements OnInit {

  adviserRegistrations: AdviserRegistration[] = [];
  errorMessage: string = '';

  constructor(private viewAdviseService: ViewAdviseService) {}

  ngOnInit(): void {
    this.viewAdviseService.getAdviserRegistrations().subscribe({
      next: (data) => this.adviserRegistrations = data,
      error: () => this.errorMessage = 'Failed to load adviser registrations'
    });
  }
}
