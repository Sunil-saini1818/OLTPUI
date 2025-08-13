import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CreateblockService, Block } from '../../services/createblock.service';

@Component({
  selector: 'app-createblock',
  templateUrl: './createblock.component.html',
  styleUrls: ['./createblock.component.css']
})
export class CreateblockComponent {
 block1!: Block;  // initialize as empty array
 n!:number;
 blockForm!: FormGroup;
  statusMessage: string = '';
  locations: string[] = [
    'EAST', 'WEST', 'NORTH', 'SOUTH',
    'NORTH-EAST', 'NORTH-WEST',
    'SOUTH-EAST', 'SOUTH-WEST'
  ];

  constructor(private fb: FormBuilder,private blockService: CreateblockService) {}
generateBlockId(): number {
  this.blockService.getBlockByCollegeId('skit').subscribe(block => {
    this.block1=block;
});
this.n=this.block1.blockId;
this.n=this.n+1;
console.log(this.n);
return this.n;
}


  ngOnInit(): void {
    this.blockForm = this.fb.group({
      blockName: ['', Validators.required],
      blockLocation: ['', Validators.required],
      carpetArea: ['', [Validators.required, Validators.min(1)]],
      noOfFloor: ['', [Validators.required, Validators.min(1)]],
      roomsPerFloor: ['', [Validators.required, Validators.min(1)]],
      blockId:this.generateBlockId,
      collegeId:{
        collegeId:'skit'
      }
    });
  }

 onSubmit(): void {
    if (this.blockForm.valid) {
      const block: Block = this.blockForm.value;
      this.blockService.createBlock(block).subscribe({
        next: (response) => {
          this.statusMessage = response;
          this.blockForm.reset();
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
