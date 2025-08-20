import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ProgramsService } from '../../services/programs.service';
import { Branch, CollegeBranch, EmployeeDept } from '../../models/college-branch';

interface BranchTableRow {
  branchId: {
    branchName: string;
    streamName: string;
  };
  status: string;
}

interface SelectItem<T> {
  label: string;
  value: T;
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

  collegeBranchList: BranchTableRow[] = [];
  displayedColumns: string[] = ['branchName', 'streamName', 'status'];
  dataSource = new MatTableDataSource<BranchTableRow>(this.collegeBranchList);

  select1: SelectItem<Branch>[] = [];
  deptList: SelectItem<EmployeeDept>[] = [];

  showBranchForm = false;
  error = '';

  branchForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private fb: FormBuilder,
              private branchService: ProgramsService, // Inject BranchService
              private programsService: ProgramsService) {
    this.branchForm = this.fb.group({
      selectedBranch: [null, Validators.required],
      selectedDept: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.loadCollegeBranches();
    this.loadBranchList();  // Fetch branch list for dropdown
    this.dataSource.paginator = this.paginator;
  }

  // Function to fetch branches from BranchService
  loadBranchList() {
    this.branchService.getBranchList().subscribe({
      next: (branches: Branch[]) => {
        // Populate select1 with branch names and other necessary data
        this.select1 = branches.map(branch => ({
          label: `${branch.branchName} (${branch.streamName})`,
          value: branch,
        }));
      },
      error: (err) => {
        console.error('Error fetching branches for dropdown:', err);
        this.error = 'Failed to load branch list for selection.';
      }
    });
  }

  loadCollegeBranches() {
    const collegeId = 'skit';
    this.programsService.getCollegeBranchesByCollegeId(collegeId).subscribe({
      next: (branches: CollegeBranch[]) => {
        // Populate the table data
        this.collegeBranchList = branches.map(branch => ({
          branchId: {
            branchName: branch.branchId.branchName || '',
            streamName: branch.branchId.streamName || '',
          },
          status: branch.status,
        }));
        this.dataSource.data = this.collegeBranchList;

        // Populate deptList with unique departments
        const uniqueDeptsMap = new Map<string, EmployeeDept>();
        branches.forEach(b => {
          if (b.deptId?.deptId && !uniqueDeptsMap.has(b.deptId.deptId)) {
            uniqueDeptsMap.set(b.deptId.deptId, b.deptId);
          }
        });
        this.deptList = Array.from(uniqueDeptsMap.values()).map(dept => ({
          label: dept.deptName || 'Unknown Dept',
          value: dept,
        }));
      },
      error: (err) => {
        console.error('Error fetching college branches:', err);
        this.error = 'Failed to load college branches.';
      }
    });
  }

  onSelectBranch(row: BranchTableRow) {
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
      const selectedBranch: Branch = this.branchForm.value.selectedBranch;
      const selectedDept: EmployeeDept = this.branchForm.value.selectedDept;

      const newBranch: CollegeBranch = {
        // collegeBranchId: 0, // or omit if backend assigns ID
        status: 'APPROVED', // your desired status
        collegeId: {
          collegeId: 'skit'
        },
        branchId: {
          branchId: selectedBranch.branchId,
          branchName: selectedBranch.branchName,
          streamName: selectedBranch.streamName,
          branchCode: selectedBranch.branchCode,
        },
        deptId: {
          deptId: selectedDept.deptId,
          deptName: selectedDept.deptName,
          deptHeadId: selectedDept.deptHeadId,
        }
      };

      this.programsService.createBranch(newBranch).subscribe({
        next: (response: string) => {
          console.log('Branch created successfully:', response);
          this.loadCollegeBranches();
          this.branchForm.reset();
          this.showBranchForm = false;
          this.error = '';
        },
        error: (err) => {
          console.error('Error creating branch:', err);
          this.error = 'Failed to create branch.';
        }
      });
    } else {
      this.error = 'Please select both branch and department.';
    }
  }
}
