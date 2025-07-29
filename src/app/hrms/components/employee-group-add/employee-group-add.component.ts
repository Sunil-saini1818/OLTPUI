import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CollegeService, College } from '../../services/college.service';
import { GroupService, EmployeeGroup } from '../../services/employeeGroup.service';

@Component({
  selector: 'app-employee-group-add',
  templateUrl: './employee-group-add.component.html',
  styleUrls: ['./employee-group-add.component.css']
})
export class EmployeeGroupAddComponent implements OnInit {
  groupForm!: FormGroup;
  colleges: College[] = [];
  isSubmitting = false;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private collegeService: CollegeService,
    private groupService: GroupService
  ) {}

  ngOnInit(): void {
    this.groupForm = this.fb.group({
      groupId: ['', Validators.required],
      groupName: ['', Validators.required],
      groupHeadId: [''],
      noOfDepartment: [1, [Validators.required, Validators.min(1)]],
      noOfWorkers: [0, [Validators.required, Validators.min(0)]],
      collegeId: ['', Validators.required]
    });

    this.fetchColleges();
  }

  fetchColleges(): void {
    this.collegeService.getAllColleges().subscribe({
      next: (data) => {
        this.colleges = data;
      },
      error: (err) => {
        console.error('Error fetching colleges:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.groupForm.invalid) return;

    this.isSubmitting = true;

    const groupData: EmployeeGroup = this.groupForm.value;

    this.groupService.addGroup(groupData).subscribe({
      next: (response) => {
        this.successMessage = response || 'Group added successfully!';
        this.groupForm.reset();
        this.isSubmitting = false;
      },
      error: (err) => {
        console.error('Error adding group:', err);
        this.successMessage = 'Something went wrong. Please try again.';
        this.isSubmitting = false;
      }
    });
  }
}
