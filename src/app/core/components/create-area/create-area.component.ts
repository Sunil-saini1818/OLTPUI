import { Component } from '@angular/core';
import { BuiltupareaService, BuiltUpAreaData } from '../../services/builtuparea.service';
@Component({
  selector: 'app-create-area',
  templateUrl: './create-area.component.html',
  styleUrls: ['./create-area.component.css']
})
export class CreateAreaComponent {
  collegeName = '';
totalArea = 0; // total of all areas combined
collegeBaId = '';
message = '';
typeOfAreas: string[] = [];
carpetAreas: number[] = [];

collegeId = 'skit';  // example collegeId; replace with actual value

constructor(private builtUpAreaService: BuiltupareaService) {}

ngOnInit(): void {
 
}

loadByBaId(): void {

  if (!this.collegeBaId) {
    alert('Enter COLLEGE_BA_ID');
    return;
  }

  this.builtUpAreaService
      .getCollegeBuildAreaByBaId(this.collegeBaId)
      .subscribe({

    next: (data) => {

  if (!data) {
    this.message = 'COLLEGE_BA_ID does not exist';

    this.collegeName = '';
    this.totalArea = 0;
    this.typeOfAreas = [];
    this.carpetAreas = [];

    return;
  }

  this.message = '';

  this.collegeName = data.collegeBaId;

  this.typeOfAreas = [
    'Instructional Area',
    'Administrative Area',
    'Amenities Area',
    'Circulation Area'
  ];

  this.carpetAreas = [
    data.instructionalArea,
    data.administrativeArea,
    data.amenitiesArea,
    data.circulationArea
  ];

  this.totalArea =
    this.carpetAreas.reduce((sum, area) => sum + area, 0);
},


   error: (err) => {

  this.message = 'COLLEGE_BA_ID does not exist';

  this.collegeName = '';
  this.totalArea = 0;
  this.typeOfAreas = [];
  this.carpetAreas = [];

  console.error(err);
   }
  });
}

// loadBuiltUpAreaData(): void {
//   this.builtUpAreaService.getCollegeBuildAreaByCollegeId(this.collegeId).subscribe({
//     next: (data: BuiltUpAreaData[]) => {
//       if (data && data.length > 0) {
//         const firstItem = data[0];  // get the zeroth index

//         // Set collegeName (you may want to get it from elsewhere if available)
//         this.collegeName = this.collegeId;

//         // Prepare arrays for display
//         this.typeOfAreas = [
//           'Instructional Area',
//           'Administrative Area',
//           'Amenities Area',
//           'Circulation Area'
//         ];

//         this.carpetAreas = [
//           firstItem.instructionalArea,
//           firstItem.administrativeArea,
//           firstItem.amenitiesArea,
//           firstItem.circulationArea
//         ];

//         // Calculate totalArea (sum of all individual areas)
//         this.totalArea = this.carpetAreas.reduce((sum, area) => sum + area, 0);

//         console.log('BuiltUpAreaData:', firstItem);
//       } else {
//         console.warn('No built-up area data found.');
//       }
//     },
//     error: (err) => {
//       console.error('Error loading built-up area data', err);
//     }
//   });
// }

}
