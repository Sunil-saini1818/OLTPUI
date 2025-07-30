import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OfficerListService, EnquiryReg } from '../../services/officer-list.service';

@Component({
  selector: 'app-get-answer',
  templateUrl: './get-answer.component.html',
  styleUrls: ['./get-answer.component.css']
})
export class GetAnswerComponent {
  enquiryId: string = '';
  errorMessage: string = '';

  constructor(
    private officerListService: OfficerListService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  onSubmit(): void {
    if (!this.enquiryId.trim()) {
      this.errorMessage = 'Enquiry Id is required';
      return;
    }

    this.officerListService.checkEnquiryStatus(this.enquiryId.trim()).subscribe({
      next: (enquiry: EnquiryReg) => {
        console.log('Received enquiry data:', enquiry);
        this.errorMessage = '';
         this.router.navigate(['result'], { relativeTo: this.route, state: { enquiryResult: enquiry } });
      },
      error: (err) => {
        console.error('Error fetching enquiry:', err);
        this.errorMessage = 'Enquiry not found or error occurred';
      }
    });
  }
}
