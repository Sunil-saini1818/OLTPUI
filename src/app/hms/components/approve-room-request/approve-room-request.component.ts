import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HostelManagerService } from '../../services/hostel-manager.service';
import { Location } from '@angular/common';
import { HostelRoomRequest } from '../../models/hostel-room-request';
import { HostelRoomInfo } from '../../models/hostel-room-info';

@Component({
  selector: 'app-approve-room-request',
  templateUrl: './approve-room-request.component.html',
  styleUrls: ['./approve-room-request.component.css']
})
export class ApproveRoomRequestComponent implements OnInit {
  roomRequest: HostelRoomRequest | null = null;
  availableRoomList: HostelRoomInfo[] = [];
  selectedRoomInfo: HostelRoomInfo = {} as HostelRoomInfo;
  availableRooms: number = 0;
  message: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hostelService: HostelManagerService,
    private location: Location
  ) { }

  get fullName(): string {
    const s = this.roomRequest?.studentRegId;
    return `${s?.firstName || ''} ${s?.lastName || ''}`.trim();
  }

  ngOnInit(): void {
  const reqId: string = this.route.snapshot.paramMap.get('reqId') ?? '';
    console.log(reqId);
  if (reqId) {
    this.hostelService.findHostelRoomRequestByReqId(reqId).subscribe({
      next: (req: HostelRoomRequest) => {
        this.roomRequest = req;

        const hostelId = req.hostelId?.hostelId?.toString() || '';
        const roomTypeId = req.roomType?.roomTypeId?.toString() || '';
        const status = 'Unallotted';

        this.fetchAvailableRooms(hostelId, roomTypeId, status);
      },
      error: err => {
        console.error('Failed to fetch room request:', err);
        this.message = '❌ Failed to load request.';
      }
    });
  }
}


  fetchAvailableRooms(hostelId: string, roomTypeId: string, status: string): void {
    this.hostelService.getHostelRoomInfoByHostelIdAndRoomTypeAndStatus(hostelId, roomTypeId, status).subscribe({
      next: (rooms: HostelRoomInfo[]) => {
        this.availableRoomList = rooms;
        this.availableRooms = rooms.length;
      },
      error: err => {
        console.error('Failed to fetch available rooms:', err);
        this.message = '❌ Failed to fetch room list.';
      }
    });
  }

  goBack(): void {
    this.location.back();
  }

  approve(): void {
    // if (!this.roomRequest || !this.selectedRoomInfo?.roomId) {
    //   this.message = '⚠️ Incomplete approval data.';
    //   return;
  }

  // this.hostelService.approveRoom(this.roomRequest, this.selectedRoomInfo).subscribe({
  //   next: res => {
  //     this.message = '✅ Request approved.';
  //   },
  //   error: err => {
  //     console.error('Approval failed:', err);
  //     this.message = '❌ Failed to approve request.';
  //   }
  // });

  reject(): void {
    // TODO: Implement if rejectRoomRequest API is available
  }
}