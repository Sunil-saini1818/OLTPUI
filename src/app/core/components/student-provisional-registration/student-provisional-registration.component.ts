// Updated student-provisional-registration.component.ts (using the service)
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentRegistrationService } from '../../services/student-registration.service';

interface Branch {
  name: string;
  id: string;
}

interface Program {
  name: string;
  id: string;
}

@Component({
  selector: 'app-student-provisional-registration',
  templateUrl: './student-provisional-registration.component.html',
  styleUrls: ['./student-provisional-registration.component.css']
})
export class StudentProvisionalRegistrationComponent implements OnInit {
  registrationForm: FormGroup;
  branches: Branch[] = [];
  programs: Program[] = [];
  selectedBranch: string = '';
  selectedProgram: string = '';

  constructor(
    private fb: FormBuilder,
    private registrationService: StudentRegistrationService, // Inject the service
    private router: Router
  ) {
    this.registrationForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      lastName: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      gender: ['', Validators.required],
      caste: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      dob: ['', Validators.required],
      religion: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      category: ['', Validators.required],
      nationality: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      fathersName: ['', [Validators.required, Validators.pattern('^[A-Za-z .]+$')]],
      mothersName: ['', [Validators.required, Validators.pattern('^[A-Za-z .]+$')]],
      permanentAddress: [''],
      postalCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      mobileNoSelf: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      city: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      telNoHome: ['', Validators.pattern('^[0-9]+$')],
      state: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      email: ['', [Validators.required, Validators.email]],
      fathersOccupation: ['', [Validators.required, Validators.pattern('^[A-Za-z .]+$')]],
      mothersOccupation: ['', [Validators.required, Validators.pattern('^[A-Za-z .]+$')]],
      officeAddress: ['', Validators.required],
      officeTelNo: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      mobileNoFather: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      panNo: ['', Validators.required],
      rollNo10th: ['', Validators.required],
      board10th: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      yearOfPassing10th: ['', [Validators.required, Validators.pattern('^[0-9]{4}$')]],
      instituteWherePassed10th: ['', [Validators.required, Validators.pattern('^[A-Za-z]+$')]],
      marksObtained10th: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      marksMaximum10th: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      aggregatePercentage10th: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      rollNo12th: [''],
      board12th: ['', Validators.pattern('^[A-Za-z]+$')],
      yearOfPassing12th: ['', Validators.pattern('^[0-9]{4}$')],
      instituteWherePassed12th: ['', Validators.pattern('^[A-Za-z]+$')],
      marksObtained12th: ['', Validators.pattern('^[0-9]+$')],
      marksMaximum12th: ['', Validators.pattern('^[0-9]+$')],
      aggregatePercentage12th: ['', Validators.pattern('^[0-9]+$')],
      pcm12th: ['', Validators.pattern('^[0-9]+$')],
      othersRollNo: [''],
      othersUniversity: ['', Validators.pattern('^[A-Za-z]+$')],
      othersYearOfPassing: ['', Validators.pattern('^[0-9]{4}$')],
      othersInstituteWherePassed: ['', Validators.pattern('^[A-Za-z]+$')],
      othersMarksObtained: ['', Validators.pattern('^[0-9]+$')],
      othersMarksMaximum: ['', Validators.pattern('^[0-9]+$')],
      othersAggregate: ['', Validators.pattern('^[0-9]+$')],
      localGaurdianAddress: ['', Validators.required],
      localGaurdianName: ['', [Validators.required, Validators.pattern('^[A-Za-z .]+$')]],
      localGaurdianPostalCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      localGaurdianMobileNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      presentLocalAddress: [''],
      presentLocalPostalCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      presentLocalMobileNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      hostelFacility: ['', Validators.required],
      busFacility: ['', Validators.required],
      ProgramId: ['']
    });
  }

  ngOnInit(): void {
    this.registrationService.getBranches().subscribe(
      data => this.branches = data
    );
  }

  onBranchChange(event: any): void {
    this.selectedBranch = event.target.value;
    this.registrationService.getPrograms(this.selectedBranch).subscribe(
      data => this.programs = data
    );
  }

  onProgramChange(event: any): void {
    this.selectedProgram = event.target.value;
    this.registrationForm.patchValue({ ProgramId: this.selectedProgram });
  }

  onSubmit(): void {
      this.registrationService.submitRegistration(this.registrationForm.value).subscribe(
        response => {
          this.router.navigate(['/homeMainConsole/core/success'], { queryParams: { regno: response.regno } });
        },
        error => {
          console.error('Submission failed', error);
        }
      );
  }
}