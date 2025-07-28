import { Component, OnInit } from '@angular/core';
import { HostelManagerService } from '../../services/hostel-manager.service';
import { HostelMasterList } from '../../models/hostel-master-list';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-hostel-details',
  templateUrl: './view-hostel-details.component.html',
  styleUrls: ['./view-hostel-details.component.css']
})
export class ViewHostelDetailsComponent implements OnInit {
  hostel!: HostelMasterList;

  constructor(private hostelManagerService: HostelManagerService,private route: ActivatedRoute) {}

  ngOnInit(): void {
    // React to parameter changes
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadHostels(id);
      }
    });
  }
 loadHostels(id: string): void {
  this.hostelManagerService.getHostelByHostelId(id).subscribe({
    next: (data: HostelMasterList) => {
      this.hostel = data; // ✅ assign as object
      console.log('Hostel loaded:', this.hostel);
    },
    error: (err) => console.error('Error loading hostel data', err)
  });
}
}
