import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Branch, Program, Semester, Section, Group } from '../../services/timetable.service' // Import interfaces from service or separate file
import { TimetableService } from '../../services/timetable.service';

@Component({
  selector: 'app-timetable-generation',
  templateUrl: './timetable-generation.component.html',
  styleUrls: ['./timetable-generation.component.css']
})
export class TimetableGenerationComponent implements OnInit {
  form: FormGroup;
  branches: Branch[] = [];
  programs: Program[] = [];
  semesters: Semester[] = [];
  sections: Section[] = [];
  groups: Group[] = [];
  message: string = '';

  constructor(
    private fb: FormBuilder,
    private timetableService: TimetableService,
    private router: Router
  ) {
    this.form = this.fb.group({
      branch: ['', Validators.required],
      program: [''],
      semester: [''],
      section: [''],
      group: [''],
      type: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadBranches();
    // this.timetableService.getFaculties().subscribe(faculties => {});
  }

  loadBranches(): void {
    this.timetableService.getBranches().subscribe({
      next: (data) => {
        this.branches = data;
      },
      error: (err) => {
        console.error('Error loading branches', err);
      }
    });
  }

  onBranchChange(): void {
    const branchId = this.form.get('branch')?.value;
    if (branchId) {
      this.timetableService.getPrograms(branchId).subscribe({
        next: (data) => {
          this.programs = data;
          this.form.patchValue({ program: '', semester: '', section: '', group: '' });
          this.semesters = [];
          this.sections = [];
          this.groups = [];
        },
        error: (err) => {
          console.error('Error loading programs', err);
        }
      });
    }
  }

  onProgramChange(): void {
    const programId = this.form.get('program')?.value;
    if (programId) {
      this.timetableService.getSemesters(programId).subscribe({
        next: (data) => {
          this.semesters = data;
          this.form.patchValue({ semester: '', section: '', group: '' });
          this.sections = [];
          this.groups = [];
        },
        error: (err) => {
          console.error('Error loading semesters', err);
        }
      });
    }
  }

  onSemesterChange(): void {
    const semesterId = this.form.get('semester')?.value;
    if (semesterId) {
      this.timetableService.getSections(semesterId).subscribe({
        next: (data) => {
          this.sections = data;
          this.form.patchValue({ section: '', group: '' });
          this.groups = [];
        },
        error: (err) => {
          console.error('Error loading sections', err);
        }
      });
    }
  }

  onSectionChange(): void {
    const sectionId = this.form.get('section')?.value;
    if (sectionId) {
      this.timetableService.getGroups(sectionId).subscribe({
        next: (data) => {
          this.groups = data;
          this.form.patchValue({ group: '' });
        },
        error: (err) => {
          console.error('Error loading groups', err);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    const groupId = this.form.get('group')?.value;
    this.timetableService.submitTimetable(groupId).subscribe({
      next: (response: any) => {
        if (response === 'success') {
          const type = this.form.get('type')?.value;
          switch (type) {
            case 'ct':
              this.router.navigate(['homeMainConsole/core/timetable-x-generator']);
              break;
            case 'rt':
              this.router.navigate(['homeMainConsole/core/remove-timetable']);
              break;
            case 'ut':
              this.router.navigate(['homeMainConsole/core/update-timetable']);
              break;
            case 'uswt':
              this.router.navigate(['homeMainConsole/core/update-subject-attendance']);
              break;
          }
        } else {
          this.message = 'Submission failed.';
        }
      },
      error: (err) => {
        console.error('Error submitting', err);
        this.message = 'Error occurred during submission.';
      }
    });
  }
}