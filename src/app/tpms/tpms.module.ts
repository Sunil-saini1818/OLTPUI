import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TpmsRoutingModule } from './tpms-routing.module';
import { TpmsComponent } from './tpms.component';


@NgModule({
  declarations: [
    TpmsComponent
  ],
  imports: [
    CommonModule,
    TpmsRoutingModule
  ]
})
export class TpmsModule { }
