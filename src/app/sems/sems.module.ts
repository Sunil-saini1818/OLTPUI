import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SemsRoutingModule } from './sems-routing.module';
import { SemsComponent } from './sems.component';


@NgModule({
  declarations: [
    SemsComponent
  ],
  imports: [
    CommonModule,
    SemsRoutingModule
  ]
})
export class SemsModule { }
