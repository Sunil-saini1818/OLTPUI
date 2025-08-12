import { Component, OnInit } from '@angular/core';
import { MatFormFieldModule } from "@angular/material/form-field";

interface SelectOption {
  id: string;
  name: string;
}

interface FacultyLoad {
  courseName: string;
  subjectType: string;
  lectureHours: number;
  tutorialHours: number;
  practicalHours: number;
}

@Component({
  selector: 'app-faculty-load',
  templateUrl: './faculty-load.component.html',
  styleUrls: ['./faculty-load.component.css'],
})
export class FacultyLoadComponent implements OnInit {

  // Dropdown lists
  branchList: SelectOption[] = [];
  programList: SelectOption[] = [];
  facultyList: SelectOption[] = [];
  displayedColumns: string[] = ['courseName', 'subjectType', 'lectureHours', 'tutorialHours', 'practicalHours'];

  // Selected values
  selectedBranch: string = '';
  selectedProgram: string = '';
  selectedFaculty: string = '';

  // Flag to show/hide faculty load table
  flagFac = false;

  // Faculty load data for table
  facultyLoadList: FacultyLoad[] = [];

  totalLoad = 0;

  constructor() { }

  ngOnInit(): void {
    // Initialize dropdowns - normally fetch from backend
    this.branchList = [
      { id: 'b1', name: 'Branch 1' },
      { id: 'b2', name: 'Branch 2' },
      { id: 'b3', name: 'Branch 3' }
    ];

    this.programList = [
      { id: 'p1', name: 'Program 1' },
      { id: 'p2', name: 'Program 2' }
    ];

    this.facultyList = [
      { id: 'f1', name: 'Faculty A' },
      { id: 'f2', name: 'Faculty B' }
    ];

    // Default selections (optional)
    this.selectedBranch = this.branchList[0].id;
    this.selectedProgram = this.programList[0].id;
    this.selectedFaculty = this.facultyList[0].id;

    this.loadFacultyLoadData();
  }

  onBranchChange() {
    // Handle branch change
    // For example, update program list or reload data
    this.loadFacultyLoadData();
  }

  onProgramChange() {
    // Handle program change
    this.loadFacultyLoadData();
  }

  onFacultyChange() {
    // Handle faculty change
    this.loadFacultyLoadData();
  }

  loadFacultyLoadData() {
    // Simulate fetching faculty load based on selections
    // You should replace this with actual API calls

    // Show table only if all selections are made
    this.flagFac = this.selectedBranch !== '' && this.selectedProgram !== '' && this.selectedFaculty !== '';

    if (!this.flagFac) {
      this.facultyLoadList = [];
      this.totalLoad = 0;
      return;
    }

    // Dummy data - in real app, fetch from backend API using selections
    this.facultyLoadList = [
      {
        courseName: 'Mathematics',
        subjectType: 'Core',
        lectureHours: 4,
        tutorialHours: 2,
        practicalHours: 0
      },
      {
        courseName: 'Physics',
        subjectType: 'Elective',
        lectureHours: 3,
        tutorialHours: 1,
        practicalHours: 2
      },
      {
        courseName: 'Chemistry',
        subjectType: 'Core',
        lectureHours: 3,
        tutorialHours: 1,
        practicalHours: 2
      }
    ];

    // Calculate total load
    this.totalLoad = this.facultyLoadList.reduce((sum, load) =>
      sum + load.lectureHours + load.tutorialHours + load.practicalHours, 0);
  }
}
