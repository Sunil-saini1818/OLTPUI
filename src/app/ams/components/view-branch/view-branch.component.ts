import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

interface Branch {
  branchId: { branchName: string; streamName: string };
  status: string;
}

interface SelectItem {
  label: string;
  value: any;
}

@Component({
  selector: 'app-viewbranch',
  templateUrl: './view-branch.component.html',
  styleUrls: ['./view-branch.component.css'],
})
export class ViewBranchComponent implements OnInit {
  labels = {
    SelectBranchForYourCollege: 'Select Branch For Your College',
    ClickOnRowToAddPrograms: 'Click On Row To Add Programs',
    SelectBranch: 'Select Branch',
    SelectDepartment: 'Select Department',
  };

  collegeBranchList: Branch[] = [];
  displayedColumns: string[] = ['branchName', 'streamName', 'status'];
  dataSource = new MatTableDataSource<Branch>(this.collegeBranchList);

  select1: SelectItem[] = [];
  deptList: SelectItem[] = [];

  showBranchForm = false;
  error = '';

  branchForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private fb: FormBuilder) {
    this.branchForm = this.fb.group({
      selectedBranch: [null, Validators.required],
      selectedDept: [null, Validators.required],
    });
  }

  ngOnInit() {
    // Load data here or via service
    this.loadCollegeBranches();
    this.loadSelectItems();
    this.loadDepartments();

    this.dataSource.paginator = this.paginator;
  }

  loadCollegeBranches() {
    // TODO: replace with actual data fetching logic
    this.collegeBranchList = [
      {
        branchId: { branchName: 'Computer Science', streamName: 'Engineering' },
        status: 'Active',
      },
      {
        branchId: { branchName: 'Business Admin', streamName: 'Management' },
        status: 'Inactive',
      },
      // Add more sample or fetched data
    ];
    this.dataSource.data = this.collegeBranchList;
  }

  loadSelectItems() {
    this.select1 = [
      { label: 'Branch 1', value: 1 },
      { label: 'Branch 2', value: 2 },
      // ...
    ];
  }

  loadDepartments() {
    this.deptList = [
      { label: 'Department A', value: 'A' },
      { label: 'Department B', value: 'B' },
      // ...
    ];
  }

  onSelectBranch(row: Branch) {
    // Handle row click action here
    console.log('Selected branch:', row);
    this.showBranchForm = true;
  }

  addNewBranch() {
    this.showBranchForm = true;
    this.error = '';
    this.branchForm.reset();
  }

  createBranch() {
    if (this.branchForm.valid) {
      // Process create branch logic
      const selectedBranch = this.branchForm.value.selectedBranch;
      const selectedDept = this.branchForm.value.selectedDept;

      console.log('Creating branch:', selectedBranch, selectedDept);

      // Reset form and hide after creation
      this.branchForm.reset();
      this.showBranchForm = false;
      this.error = '';
    } else {
      this.error = 'Please select both branch and department.';
    }
  }
}
