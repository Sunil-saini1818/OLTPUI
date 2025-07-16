import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FcmsRoutingModule } from './fcms-routing.module';
import { FcmsComponent } from './fcms.component';


@NgModule({
  declarations: [
    FcmsComponent
  ],
  imports: [
    CommonModule,
    FcmsRoutingModule
  ]
})
export class FcmsModule { }
