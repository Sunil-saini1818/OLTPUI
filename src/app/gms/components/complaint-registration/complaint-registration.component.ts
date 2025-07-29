/*
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ComplaintServiceService } from '../../services/complaint-service.service';

@Component({
  selector: 'app-complaint-registration',
  templateUrl: './complaint-registration.component.html',
  styleUrls: ['./complaint-registration.component.css']
})
export class ComplaintRegistrationComponent {
    complaintData: any = {
    userName: '',
    emailId: '',
    password: '',
    gender: '',
    contactNo: '',
    userType: ''
  };

  genders = ['male', 'female'];
  userTypes = ['Teacher', 'Student', 'Staff', 'Management', 'H_Authorities'];

  constructor(private service: ComplaintServiceService) {}

  onSubmit(): void {
    if (this.isFormValid()) {
      this.service.registerComplaint(this.complaintData).subscribe({
        next: () => {
          alert('Complaint Registered Successfully');
          this.resetForm();
        },
        error: () => {
          alert('Error occurred while submitting');
        }
      });
    } else {
      alert('Please fill all required fields.');
    }
  }

  isFormValid(): boolean {
    const { userName, emailId, password, gender, contactNo, userType } = this.complaintData;
    return userName && emailId && password && gender && contactNo && userType;
  }

  resetForm(): void {
    this.complaintData = {
      userName: '',
      emailId: '',
      password: '',
      gender: '',
      contactNo: '',
      userType: ''
    };
  }
}

*/
import { Component } from '@angular/core';
import { ComplaintServiceService } from '../../services/complaint-service.service';

@Component({
  selector: 'app-complaint-registration',
  templateUrl: './complaint-registration.component.html',
  styleUrls: ['./complaint-registration.component.css']
})
export class ComplaintRegistrationComponent {
  complaintData: any = {
    userName: '',
    emailId: '',
    password: '',
    gender: '',
    contactNo: '',
    userType: ''
  };

  genders = ['male', 'female'];
  userTypes = ['Teacher', 'Student', 'Staff', 'Management', 'H_Authorities'];

  // New: list of complaints
  complaintList: any[] = [];
  showTable: boolean = false;

  constructor(private service: ComplaintServiceService) {}

  onSubmit(): void {
    if (this.isFormValid()) {
      this.service.registerComplaint(this.complaintData).subscribe({
        next: () => {
          alert('Complaint Registered Successfully');
          this.resetForm();
          this.fetchComplaintList(); // Call list method after success
        },
        error: () => {
          alert('Error occurred while submitting');
        }
      });
    } else {
      alert('Please fill all required fields.');
    }
  }

  fetchComplaintList(): void {
    this.service.getComplaintList().subscribe({
      next: (res: any[]) => {
        this.complaintList = res;
        this.showTable = true;
      },
      error: () => {
        alert('Failed to load complaint list.');
      }
    });
  }

  isFormValid(): boolean {
    const { userName, emailId, password, gender, contactNo, userType } = this.complaintData;
    return userName && emailId && password && gender && contactNo && userType;
  }

  resetForm(): void {
    this.complaintData = {
      userName: '',
      emailId: '',
      password: '',
      gender: '',
      contactNo: '',
      userType: ''
    };
  }
}

