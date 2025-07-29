import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentPersonalService } from '../../services/student-personal.service';
@Component({
  selector: 'app-student-personal',
  templateUrl: './student-personal.component.html',
  styleUrls: ['./student-personal.component.css']
})
export class StudentPersonalComponent {
studentForm: FormGroup;
  studentData: any = null;
  errorMsg: string = '';
  loading: boolean = false;

  constructor(private fb: FormBuilder, private studentService: StudentPersonalService) {
    this.studentForm = this.fb.group({
      userid: ['', Validators.required]
    });
  }

  fetchStudent() {
    if (this.studentForm.valid) {
      this.loading = true;
      const userid = this.studentForm.get('userid')?.value;
      this.errorMsg = '';
      this.studentData = null;

      this.studentService.getStudentById(userid).subscribe({
        next: (res) => {
          this.studentData = res;
          this.loading = false;
        },
        error: (err) => {
          this.errorMsg = 'Student not found or server error.';
          this.loading = false;
        }
      });
    }
  }
}

