import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ems',
  templateUrl: './ems.component.html',
  styleUrls: ['./ems.component.css']
})
export class EmsComponent {
 isSurveyPanelOpen: boolean = true; // Controls the expansion panel state
  constructor(private router: Router) { }
}
