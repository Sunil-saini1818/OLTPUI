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
  statusMessage: string = '';
  constructor(private fb: FormBuilder, private roomTypeService: RoomtypeService) { }

  ngOnInit(): void {
    this.roomTypeForm = this.fb.group({
      areaType: ['', Validators.required],
      roomType: ['', Validators.required],
      collegeId: {
        collegeId: 'skit'
      }
    });
  }
  onSubmit(): void {

    if (this.roomTypeForm.valid) {

      this.roomTypeService.createRoomType(this.roomTypeForm.value).subscribe({

        next: (response) => {

          this.statusMessage = 'Room type created successfully!';

          this.roomTypeForm.patchValue({
            areaType: '',
            roomType: '',
            collegeId: {
              collegeId: 'skit'
            }
          });



        },

        error: (error) => {

          console.error('Error creating room type:', error);

          this.statusMessage = 'Failed to create room type.';

          setTimeout(() => {
            this.statusMessage = '';
          }, 3000);

        }

      });

    }

  }
}
