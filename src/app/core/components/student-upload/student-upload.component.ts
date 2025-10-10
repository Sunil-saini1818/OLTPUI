import { Component, OnInit } from '@angular/core';
import { Branch, Program } from '../../models/student.model';
import { SharedService } from '../../services/shared.service';
import { StudentRegistrationService } from '../../services/student-registration.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-upload',
  templateUrl: './student-upload.component.html',
  styleUrls: ['./student-upload.component.css']
})
export class StudentUploadComponent implements OnInit {
  branches: Branch[] = [];
  programs: Program[] = [];
  selectedBranch: string = '';
  selectedProgram: string = '';
  file: File | null = null;

  constructor(
    private studentService: StudentRegistrationService,
    private sharedService: SharedService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.studentService.getBranches().subscribe(data => {
      this.branches = data;
    });
  }

  onBranchChange(): void {
    console.log("Branch"+this.selectedBranch);
    if (this.selectedBranch) {
      this.studentService.getPrograms(this.selectedBranch).subscribe(data => {
        this.programs = data;
      });
    } else {
      this.programs = [];
    }
  }

  onFileChange(event: any): void {
    if (event.target.files.length > 0) {
      this.file = event.target.files[0];
    }
  }

  onSubmit(): void {
    if (this.selectedBranch && this.selectedProgram && this.file) {
      this.studentService.submitUploadRegistration(this.selectedBranch, this.selectedProgram, this.file).subscribe(
        response => {
          this.sharedService.students = response.students;
          this.router.navigate(['homeMainConsole/core/show-students']);
        },
        error => {
          console.error('Submission failed', error);
        }
      );
    } else {
      console.error('Form is invalid');
    }
  }
}
