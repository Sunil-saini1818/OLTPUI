import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoreComponent } from './core.component';
import { ChangepasswordComponent } from './components/changepassword/changepassword.component';
import { EditprofileComponent } from './components/editprofile/editprofile.component';

const routes: Routes = [{ path: '', component: CoreComponent },
  { path: 'changepassword', component: ChangepasswordComponent },
{ path: 'editprofile', component: EditprofileComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule { }
