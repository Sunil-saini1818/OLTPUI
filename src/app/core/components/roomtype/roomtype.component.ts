import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RoomtypeService } from '../../services/roomtype.service';
@Component({
  selector: 'app-roomtype',
  templateUrl: './roomtype.component.html',
  styleUrls: ['./roomtype.component.css']
})
export class RoomtypeComponent {
 roomTypeForm!: FormGroup;

  constructor(private fb: FormBuilder, private roomTypeService: RoomtypeService) {}

  ngOnInit(): void {
    this.roomTypeForm = this.fb.group({
      areaType: ['', Validators.required],
      roomType: ['', Validators.required],
      collegeId:{
        collegeId:'skit'
      },
      roomTypeId:6
    });
  }

  onSubmit(): void {
    if (this.roomTypeForm.valid) {
      this.roomTypeService.createRoomType(this.roomTypeForm.value).subscribe({
        next: (response) => {
          alert('Room type created successfully!');
          this.roomTypeForm.reset();
        },
        error: (error) => {
          console.error('Error creating room type:', error);
          alert('Failed to create room type.');
        }
      });
    }
  }
}
