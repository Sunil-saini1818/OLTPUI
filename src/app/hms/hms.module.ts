import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HmsRoutingModule } from './hms-routing.module';
import { HmsComponent } from './hms.component';


@NgModule({
  declarations: [
    HmsComponent
  ],
  imports: [
    CommonModule,
    HmsRoutingModule
  ]
})
export class HmsModule { }
