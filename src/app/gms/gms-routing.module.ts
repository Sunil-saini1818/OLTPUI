import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GmsComponent } from './gms.component';

const routes: Routes = [{ path: '', component: GmsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GmsRoutingModule { }
