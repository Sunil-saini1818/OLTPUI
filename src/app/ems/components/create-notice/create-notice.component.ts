import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CollegeDTO, NoticeDTO, NoticeService } from '../../services/notice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-notice',
  templateUrl: './create-notice.component.html',
  styleUrls: ['./create-notice.component.css']
})
export class CreateNoticeComponent implements OnInit {
   noticeForm!: FormGroup;
  collegeDetails?: CollegeDTO;
  components: any[] = [];
  departments: any[] = [];

  constructor(private fb: FormBuilder, private noticeService: NoticeService, private router: Router) {}

  ngOnInit() {
    this.noticeForm = this.fb.group({
      id: [''],
      title: ['', Validators.required],
      collegeId: ['', Validators.required],
      componentId: ['', Validators.required],
      departmentId: ['', Validators.required],
      message: ['', Validators.required],
      typeOfAccess: ['', Validators.required]
    });

    // Load dropdown data
    this.loadComponents();
    this.loadDepartments();

    // Watch collegeId changes to fetch details
    this.noticeForm.get('collegeId')?.valueChanges.subscribe(collegeId => {
      if (collegeId) {
        this.fetchCollegeDetails(collegeId);
      } else {
        this.collegeDetails = undefined;
      }
    });
  }

  fetchCollegeDetails(collegeId: string) {
    this.noticeService.getCollegeById(collegeId).subscribe({
      next: (college) => this.collegeDetails = college,
      error: () => this.collegeDetails = undefined
    });
  }

  loadComponents() {
    this.noticeService.getSurveyComponents().subscribe({
      next: (data) => this.components = data,
      error: (err) => console.error('Component load error', err)
    });
  }

  loadDepartments() {
    this.noticeService.getDepartments().subscribe({
      next: (data) => this.departments = data,
      error: (err) => console.error('Department load error', err)
    });
  }

  submitNotice() {
    if (this.noticeForm.valid) {
      const formValue = this.noticeForm.value;

      const payload: NoticeDTO = {
        id: formValue.id,
        title: formValue.title,
        message: formValue.message,
        typeOfAccess: formValue.typeOfAccess,
        collegeId: formValue.collegeId,
        timeStamp: new Date().toISOString() 

        // collegeId: { collegeId: formValue.collegeId }
      };

 this.noticeService.submitNotice(payload).subscribe({
  next: () => {
    alert('Notice submitted successfully!');
    this.router.navigate(['/ems/app-successfullTransaction']);  // Navigate on success
  },
  error: (err) => {
    alert('Error: ' + (err.error?.message || err.message));
    this.router.navigate(['/ems/app-failed-transaction']);       // Navigate on error
  }
});
    }
  }
}
