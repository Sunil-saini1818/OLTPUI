import { Component, OnInit } from '@angular/core';
import { HostelMasterList } from 'src/app/hms/models/hostel-master-list';
import { HostelManagerService } from 'src/app/hms/services/hostel-manager.service';
import { College } from '../../models/college';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-hostel-list',
  templateUrl: './view-hostel-list.component.html',
  styleUrls: ['./view-hostel-list.component.css']
})
export class ViewHostelListComponent implements OnInit {
  hostelMasterList: HostelMasterList[] = [];

  constructor(private hostelManagerService: HostelManagerService, 
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadHostels();
  }
 collegeList: College[] = [];

  loadHostels(): void {

    this.loadCollegeNames();
    
    this.hostelManagerService.getAllHostels().subscribe({
      next: (list: HostelMasterList[]) => { this.hostelMasterList = list; console.log('ok',this.hostelMasterList);
      },
      error: (err) => console.error('Error loading hostel data', err)
    });
    console.log(this.hostelMasterList);
    console.log(this.collegeList);
  }

  loadCollegeNames(): void {
    this.hostelManagerService.getCollegeList().subscribe({
      next: (list: College[]) => {
        this.collegeList = list;
        console.log('Loaded colleges:', this.collegeList);  // Add this line to see actual data
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load college list:', err);
      }
    });
  }
  onRowClick(hostel: HostelMasterList): void {
    console.log('Row clicked:', hostel);
   this.router.navigate(['view-hostel', hostel.hostelId], { relativeTo: this.route });

  }

}
