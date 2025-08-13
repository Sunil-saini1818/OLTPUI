import { Component } from '@angular/core';

@Component({
  selector: 'app-create-area',
  templateUrl: './create-area.component.html',
  styleUrls: ['./create-area.component.css']
})
export class CreateAreaComponent {
 collegeName = 'ABC Engineering College';
  totalArea = 2.5; // in acres

  typeOfAreas: string[] = [
    'Instructional Area',
    'Administrative Area',
    'Amenities Area',
    'Circulation Area'
  ];

  carpetAreas: number[] = [
    1200, 800, 600, 400 // in square meters
  ];
}
