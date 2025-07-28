import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacilityManagerService } from '../../services/facility-manager.service';
import { HostelManagerService } from '../../services/hostel-manager.service';
import { HostelMasterList } from '../../models/hostel-master-list';
import { HostelFloorInfo } from '../../models/hostel-floor-info';
import { HostelRoomInfo } from '../../models/hostel-room-info';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-create-floor-info',
  templateUrl: './create-floor-info.component.html',
  styleUrls: ['./create-floor-info.component.css']
})
export class CreateFloorInfoComponent implements OnInit {
  floorForm!: FormGroup;
  hostels: HostelMasterList[] = [];
  floors: string[] = [];
  totalRooms: number = 0;

  constructor(
    private fb: FormBuilder,
    // private floorService: FacilityManagerService,
    private hostelService: HostelManagerService,
    private snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.floorForm = this.fb.group({
      hostelId: ['', Validators.required],
      floorId: ['', Validators.required],
      singleAc: [0, [Validators.required, Validators.min(0)]],
      singleNonAc: [0, [Validators.required, Validators.min(0)]],
      doubleAc: [0, [Validators.required, Validators.min(0)]],
      doubleNonAc: [0, [Validators.required, Validators.min(0)]]
    });

    this.loadHostels();
    this.setupRoomTotalListener();
  }

  loadHostels() {
    this.hostelService.getAllHostels().subscribe({
      next: (data) => this.hostels = data,
      error: (err) => console.error('Error loading hostels', err)
    });
  }

  setupRoomTotalListener() {
    this.floorForm.valueChanges.subscribe(values => {
      const { singleAc, singleNonAc, doubleAc, doubleNonAc } = values;
      this.totalRooms = (+singleAc || 0) + (+singleNonAc || 0) + (+doubleAc || 0) + (+doubleNonAc || 0);
    });
  }

 onHostelChange(hostelId: string) {
  if (!hostelId) {
    this.floors = [];
    this.totalRooms = 0;
    return;
  }

  this.hostelService.getRoomInfoByHostelId(hostelId).subscribe({
    next: (roomList: HostelRoomInfo[]) => {
      const allFloorIds = Array.from(
        new Set(roomList.map(room => room.floorId?.trim()).filter(id => !!id))
      );

      this.hostelService.getHostelFloorInfo().subscribe({
        next: (allCreatedFloors: HostelFloorInfo[]) => {
          const usedFloorIds = allCreatedFloors
            .filter(f => f.pk.hostelId?.trim() === hostelId?.trim())
            .map(f => f.pk.floorId?.trim());

          // Final usable floor list
          this.floors = allFloorIds.filter(floor => !usedFloorIds.includes(floor));

          console.log('📦 All Floors in Rooms:', allFloorIds);
          console.log('❌ Already Created Floors:', usedFloorIds);
          console.log('✅ Final Available Floors:', this.floors);

          this.totalRooms = roomList.length;
        },
        error: err => {
          console.error('Error loading floor info', err);
          this.floors = allFloorIds; // fallback
          this.totalRooms = roomList.length;
        }
      });
    },
    error: err => {
      console.error('Error fetching room info', err);
      this.floors = ['1', '2', '3']; // optional fallback
      this.totalRooms = 0;
    }
  });
}



  onSubmit() {
    if (this.floorForm.valid) {
      const form = this.floorForm.value;

      const selectedHostelId = form.hostelId;
      const selectedFloorId = form.floorId;

      const payload: HostelFloorInfo = {
        pk: {
          hostelId: selectedHostelId,
          floorId: selectedFloorId
        },
        totalRooms: this.totalRooms,
        singleAc: +form.singleAc,
        singleNonAc: +form.singleNonAc,
        doubleAc: +form.doubleAc,
        doubleNonAc: +form.doubleNonAc,
        hostelId: {
          hostelId: selectedHostelId
        }
      };

      this.hostelService.createFloor(payload).subscribe({
        next: () => {
          this.snackbar.open('✅ Floor created successfully!', 'Close', { duration: 3000 });
          this.floorForm.reset();
          this.totalRooms = 0;
          this.floors = [];
        },
        error: err => {
          console.error('Error creating floor', err);
          this.snackbar.open('❌ Failed to create floor.', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
