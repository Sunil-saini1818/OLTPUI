import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SemsComponent } from './sems.component';

const routes: Routes = [{ path: '', component: SemsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SemsRoutingModule { }
