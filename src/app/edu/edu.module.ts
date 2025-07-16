import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EduRoutingModule } from './edu-routing.module';
import { EduComponent } from './edu.component';


@NgModule({
  declarations: [
    EduComponent
  ],
  imports: [
    CommonModule,
    EduRoutingModule
  ]
})
export class EduModule { }
