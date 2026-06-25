import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CreateblockService, Block } from '../../services/createblock.service';

@Component({
  selector: 'app-createblock',
  templateUrl: './createblock.component.html',
  styleUrls: ['./createblock.component.css']
})
export class CreateblockComponent {

  n!: number;
  blockForm!: FormGroup;
  statusMessage: string = '';
  locations: string[] = [
    'EAST', 'WEST', 'NORTH', 'SOUTH',
    'NORTH-EAST', 'NORTH-WEST',
    'SOUTH-EAST', 'SOUTH-WEST'
  ];

  constructor(private fb: FormBuilder, private blockService: CreateblockService) { }


  ngOnInit(): void {
    this.blockForm = this.fb.group({
      blockName: ['', Validators.required],
      blockLocation: ['', Validators.required],
      carpetArea: ['', [Validators.required, Validators.min(1)]],
      noOfFloor: ['', [Validators.required, Validators.min(1)]],
      roomsPerFloor: ['', [Validators.required, Validators.min(1)]],
      collegeId: this.fb.group({
        collegeId: ['skit']
      })
    });
  }

  onSubmit(): void {
    if (this.blockForm.valid) {
      const block: Block = this.blockForm.value;
      this.blockService.createBlock(block).subscribe({
        next: (response) => {
          
          this.statusMessage = 'Block data saved successfully!';

          this.blockForm.reset();

          this.blockForm.patchValue({
            collegeId: {
              collegeId: 'skit'
            }
          });
          setTimeout(() => {
            this.statusMessage = '';
            }, 3000);
        },
        error: (err) => {
          this.statusMessage = 'Failed to create block. Please try again.';
          console.error(err);
        }
      });
    } else {
      this.statusMessage = 'Please fill all required fields.';
    }
  }
}
