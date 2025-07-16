import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmsRoutingModule } from './ems-routing.module';
import { EmsComponent } from './ems.component';


@NgModule({
  declarations: [
    EmsComponent
  ],
  imports: [
    CommonModule,
    EmsRoutingModule
  ]
})
export class EmsModule { }
