import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { CollegePrograms } from '../../models/college-programs';
import { ProgramsService } from '../../services/programs.service';

@Component({
  selector: 'app-view-programs',
  templateUrl: './view-programs.component.html',
  styleUrls: ['./view-programs.component.css']
})
export class ViewProgramsComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['branchName', 'streamName', 'programName'];
  dataSource = new MatTableDataSource<CollegePrograms>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private collegeProgramService: ProgramsService) {}

  ngOnInit() {
    const collegeId = 'skit';  // replace with dynamic if needed
    this.collegeProgramService.getCollegeProgramsByBranch(collegeId).subscribe({
      next: (programs) => {
        this.dataSource.data = programs;
        console.log(this.dataSource);
      },
      error: (err) => {
        console.error('Failed to load programs', err);
      }
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

}

