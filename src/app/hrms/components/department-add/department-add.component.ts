import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {EmployeeGroup,GroupService} from '../../services/employeeGroup.service'; // import the service
import {OrganisationService} from '../../services/organization.service';

@Component({
  selector: 'app-department-add',
  templateUrl: './department-add.component.html',
  styleUrls: ['./department-add.component.css']
})
export class DepartmentAddComponent implements OnInit {
  deptForm!: FormGroup;
  groupList: EmployeeGroup[] = [];
  isSubmitting = false;
  successMessage = '';

  constructor(private fb: FormBuilder, private groupService: GroupService,  private organisationService: OrganisationService) {}

  ngOnInit(): void {
    this.deptForm = this.fb.group({
      deptName: ['', [Validators.required, Validators.minLength(3)]],
      groupId: ['', Validators.required],
      empID: ['', [Validators.required]]
    });

    this.fetchGroupList();
  }

  fetchGroupList(): void {
    this.groupService.getAllGroups().subscribe({
      next: (data) => {
        this.groupList = data;
      },
      error: (err) => {
        console.error('Error fetching group list', err);
      }
    });
  }

  onSubmit(): void {
    if (this.deptForm.invalid) return;

    this.isSubmitting = true;

    const { deptName, groupId, empID } = this.deptForm.value;

    this.organisationService.addDepartment(deptName, groupId, empID).subscribe({
      next: (response) => {
        console.log('Backend response:', response);
        this.successMessage = response || 'Department added successfully.';
        this.deptForm.reset();
        this.isSubmitting = false;
      },
      error: (err) => {
        console.error('Error submitting form:', err);
        this.successMessage = 'Something went wrong. Please try again.';
        this.isSubmitting = false;
      }
    });
  }
}