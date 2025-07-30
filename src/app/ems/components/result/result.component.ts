import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EnquiryReg } from '../../services/officer-list.service';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.css']
})
export class ResultComponent implements OnInit {
  enquiryResult: EnquiryReg | null = null;

  constructor(private router: Router) {}

ngOnInit(): void {
  const state = history.state;
  if (state && state.enquiryResult) {
    this.enquiryResult = state.enquiryResult;
    console.log('Enquiry status:', state.enquiryResult); 
  } else {
    this.router.navigate(['/get-answer']);
  }
}


  onHome(): void {
    this.router.navigate(['/']);
  }

  onBack(): void {
    this.router.navigate(['/get-answer']);
  }
}
