import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoreComponent } from './core.component';
import { CreateAreaComponent } from './components/create-area/create-area.component';
import { CreatebuiltupareaComponent } from './components/createbuiltuparea/createbuiltuparea.component';
import { CreateblockComponent } from './components/createblock/createblock.component';
import { RoomtypeComponent } from './components/roomtype/roomtype.component';
import { UniversityRequestComponent } from './components/university-request/university-request.component';
import { CreateUniIdComponent } from './components/create-uni-id/create-uni-id.component';
import { CollegeRequestComponent } from './components/college-request/college-request.component';
import { CreateCollegeIdComponent } from './components/create-college-id/create-college-id.component';
import { ViewMasterPlanComponent } from './components/view-master-plan/view-master-plan.component';
import { EditprofileComponent } from './components/editprofile/editprofile.component';
import { ChangepasswordComponent } from './components/changepassword/changepassword.component';

const routes: Routes = [{ path: '', component: CoreComponent },
  { path: 'createarea', component: CreateAreaComponent },
  { path: 'createbuiltarea', component: CreatebuiltupareaComponent },
  { path: 'createblock', component: CreateblockComponent },
  { path: 'roomtype', component: RoomtypeComponent },
  {path:'approveuniversity',component:UniversityRequestComponent},
  { path: 'create-uni-id', component: CreateUniIdComponent },
  { path: 'approvecollege', component: CollegeRequestComponent },
  { path: 'create-college-id', component: CreateCollegeIdComponent },
  { path: 'viewMasterPlan', component:ViewMasterPlanComponent },
  { path: 'editprofile' ,component:EditprofileComponent},
  { path: 'changepassword' ,component:ChangepasswordComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule { }
