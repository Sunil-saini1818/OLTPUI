import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HmsComponent } from './hms.component';

const routes: Routes = [{ path: '', component: HmsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HmsRoutingModule { }
