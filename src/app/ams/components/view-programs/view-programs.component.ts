import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

interface CollegeProgram {
  collegeBranchId: {
    branchId: {
      branchName: string;
      streamName: string;
    }
  };
  programId: {
    programName: string;
  }
}

@Component({
  selector: 'app-view-programs',
  templateUrl: './view-programs.component.html',
  styleUrls: ['./view-programs.component.css']
})
export class ViewProgramsComponent implements OnInit {

  displayedColumns: string[] = ['branchName', 'streamName', 'programName'];
  dataSource = new MatTableDataSource<CollegeProgram>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit() {
    // Example data; replace with your real data fetching logic
    const collegeprogramlist: CollegeProgram[] = [
      {
        collegeBranchId: {
          branchId: {
            branchName: 'Computer Science',
            streamName: 'Engineering'
          }
        },
        programId: {
          programName: 'B.Tech'
        }
      },
      {
        collegeBranchId: {
          branchId: {
            branchName: 'Business',
            streamName: 'Management'
          }
        },
        programId: {
          programName: 'MBA'
        }
      }
      // add more entries as needed
    ];

    this.dataSource.data = collegeprogramlist;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

}
