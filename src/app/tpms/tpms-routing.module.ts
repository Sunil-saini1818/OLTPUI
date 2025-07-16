import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TpmsComponent } from './tpms.component';

const routes: Routes = [{ path: '', component: TpmsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TpmsRoutingModule { }
