import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EduRoutingModule } from './edu-routing.module';
import { EduComponent } from './edu.component';
import { CreateCollegeHRComponent } from './components/create-college-hr/create-college-hr.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@NgModule({
  declarations: [
    EduComponent,
    CreateCollegeHRComponent
  ],
  imports: [
    CommonModule,
    EduRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule
  ],
})
export class EduModule { }
