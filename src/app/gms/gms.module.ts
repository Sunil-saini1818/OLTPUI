import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GmsRoutingModule } from './gms-routing.module';
import { GmsComponent } from './gms.component';


@NgModule({
  declarations: [
    GmsComponent
  ],
  imports: [
    CommonModule,
    GmsRoutingModule
  ]
})
export class GmsModule { }
