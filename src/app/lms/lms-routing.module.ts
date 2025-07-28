import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { VendorListComponent } from './components/newVendor/vendor.component';
import { VendorsComponent } from './components/vendors/vendors.component';
import { LibraryComponent } from './components/library/library.component';
import { NewLibraryComponent } from './components/new-library/new-library.component';
import { UpdateLibraryComponent } from './components/update-library/update-library.component';
import { FacultyViewRequestComponent } from './components/faculty-view-request/faculty-view-request.component';
import { SubscribeJournalComponent } from './components/subscribe-journal/subscribe-journal.component';
import { ViewJournalComponent } from './components/view-journal/view-journal.component';
import { DeleteVendorComponent } from './components/delete-vendor/delete-vendor.component';
import { ViewCirculationComponent } from './components/view-circulation/view-circulation.component';
import { ViewDamageComponent } from './components/view-damage/view-damage.component';
import { AddDamageComponent } from './components/add-damage/add-damage.component';

const routes: Routes = [
  {
    path: '',
    component: NavBarComponent,
    children: [
      {path: 'add-new-vendor', component: VendorListComponent },
      {path: 'view-vendor-list', component: VendorsComponent },
      {path: 'update-library',component:UpdateLibraryComponent},
      {path: 'view-library',component:LibraryComponent},
      {path: 'faculty-request',component:FacultyViewRequestComponent},
      {path: 'Subscribe-journal',component:SubscribeJournalComponent},
      {path:'View-Journal',component:ViewJournalComponent},
      {path:'Delete-Vendor',component:DeleteVendorComponent},
      {path:'View-Circulation',component:ViewCirculationComponent}   ,
      {path:'View-Damage-books',component:ViewDamageComponent},
      {path:'Add-Damage',component:AddDamageComponent}
    ]
  },
  // fallback route (optional)
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LmsRoutingModule { }
