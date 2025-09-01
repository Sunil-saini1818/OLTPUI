import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentData } from 'src/app/homeInterfaces/StudentData';
import { RoomRequestService } from 'src/app/homeServices/room-request.service';
import { MatSnackBar } from '@angular/material/snack-bar'; // Import MatSnackBar

export interface Hostel {
  hostelId: string;
  name: string;
  address: string;
  floors: number;
  hostelType: string;
  totalRooms: number;
  rId: string;
  roomTypes: number;
  collegeId: { collegeId: string };
}

export interface RoomType {
  roomTypeId: string;
  roomTypeName: string;
}

@Component({
  selector: 'app-hostel-request',
  templateUrl: './hostel-request.component.html',
  styleUrls: ['./hostel-request.component.css']
})
export class HostelRequestComponent implements OnInit {
  studentForm: FormGroup;
  roomForm: FormGroup;
  studentData: StudentData | null = null;
  hostels: Hostel[] = [];
  roomTypes: RoomType[] = [];
  showRoomForm = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private roomRequestService: RoomRequestService,
    private cdr: ChangeDetectorRef,
    private snackBar: MatSnackBar // Inject MatSnackBar
  ) {
    this.studentForm = this.fb.group({
      registrationNumber: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(20),
        Validators.pattern('^[a-zA-Z0-9]*$')
      ]],
      dateOfBirth: ['', Validators.required]
    });

    this.roomForm = this.fb.group({
      hostelName: ['', Validators.required],
      roomType: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.roomForm.get('hostelName')?.valueChanges.subscribe(hostelId => {
      if (hostelId) {
        this.roomRequestService.fetchRoomTypes(hostelId).subscribe({
          next: (roomTypes) => {
            this.roomTypes = roomTypes;
            this.roomForm.get('roomType')?.setValue('');
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error fetching room types:', err);
            this.errorMessage = 'Failed to load room types. Please try again.';
            this.roomTypes = [];
            this.roomForm.get('roomType')?.setValue('');
            this.cdr.detectChanges();
          }
        });
      }
    });
  }

  onSubmitStudentForm(): void {
    if (this.studentForm.valid) {
      this.errorMessage = null;
      const { registrationNumber, dateOfBirth } = this.studentForm.value;
      const formattedDob = new Date(dateOfBirth).toISOString().split('T')[0];
      this.roomRequestService.getStudentData(registrationNumber, formattedDob).subscribe({
        next: (data) => {
          this.studentData = data;
          if (data.gender) {
            this.roomRequestService.fetchHostels(data.gender).subscribe({
              next: (hostels) => {
                this.hostels = hostels;
                this.showRoomForm = true;
                this.cdr.detectChanges();
              },
              error: (err) => {
                console.error('Error fetching hostels:', err);
                this.errorMessage = 'Failed to load hostels. Please try again.';
                this.snackBar.open(this.errorMessage, 'Close', {
                  duration: 3000,
                });
                this.cdr.detectChanges();
              }
            });
          } else {
            this.errorMessage = 'Gender not provided. Cannot load hostels.';
            this.showRoomForm = false;
            this.snackBar.open(this.errorMessage, 'Close', {
              duration: 3000,
            });
            this.cdr.detectChanges();
          }
        },
        error: (err) => {
          console.error('Error fetching student data:', err);
          this.errorMessage = 'Failed to load student data. Please check your input.';
          this.snackBar.open(this.errorMessage, 'Close', {
            duration: 3000,
          });
          this.cdr.detectChanges();
        }
      });
    }
  }

  onSubmitRoomForm(): void {
    if (this.roomForm.valid) {
      const { hostelName, roomType } = this.roomForm.value;
      console.log(hostelName, roomType);
      if (this.studentData?.regNo) {
        this.roomRequestService.submitRoomRequest(hostelName, roomType, this.studentData.regNo).subscribe({
          next: (response) => {
            this.snackBar.open('Room request submitted successfully!', 'Close', {
              duration: 3000,
            });
          },
          error: (err) => {
            console.error('Error submitting room request:', err);
            if (err.status) {
              console.error('Error Status:', err.status);
              console.error('Error Message:', err.message);
            }
            this.errorMessage = 'Failed to submit room request. Please try again.';
            this.snackBar.open(this.errorMessage, 'Close', {
              duration: 3000,
            });
            this.cdr.detectChanges();
          }
        });
      } else {
        this.errorMessage = 'Student registration number is not available.';
        this.snackBar.open(this.errorMessage, 'Close', {
          duration: 3000,
        });
        this.cdr.detectChanges();
      }
    }
  }
}
