import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EduRoutingModule } from './edu-routing.module';
import { EduComponent } from './edu.component';
import { CreateCollegeHRComponent } from './components/create-college-hr/create-college-hr.component';


@NgModule({
  declarations: [
    EduComponent,
    CreateCollegeHRComponent
  ],
  imports: [
    CommonModule,
    EduRoutingModule
  ]
})
export class EduModule { }
