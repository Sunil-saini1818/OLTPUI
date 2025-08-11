import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EduComponent } from './edu.component';
import { CreateCollegeHRComponent } from './components/create-college-hr/create-college-hr.component';

const routes: Routes = [{ path: '', component: EduComponent },
  {
    path:'createcollegehr',component: CreateCollegeHRComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EduRoutingModule { }
