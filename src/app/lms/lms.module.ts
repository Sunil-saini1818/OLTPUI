import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LmsRoutingModule } from './lms-routing.module';
import { LmsComponent } from './lms.component';
import { VendorListComponent } from './components/newVendor/vendor.component'
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LibraryComponent } from './components/library/library.component';
import { VendorsComponent } from './components/vendors/vendors.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button'; 
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { NewLibraryComponent } from './components/new-library/new-library.component';
import { UpdateLibraryComponent } from './components/update-library/update-library.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { FacultyViewRequestComponent } from './components/faculty-view-request/faculty-view-request.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { SubscribeJournalComponent } from './components/subscribe-journal/subscribe-journal.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { ViewJournalComponent } from './components/view-journal/view-journal.component';
import { DeleteVendorComponent } from './components/delete-vendor/delete-vendor.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ViewCirculationComponent } from './components/view-circulation/view-circulation.component';
import { AddDamageComponent } from './components/add-damage/add-damage.component';
import { ViewDamageComponent } from './components/view-damage/view-damage.component';
@NgModule({
  declarations: [
    LmsComponent,
    VendorListComponent,
    LibraryComponent,
    VendorsComponent,
    NewLibraryComponent,
    UpdateLibraryComponent,
    NavBarComponent,
    FacultyViewRequestComponent,
    SubscribeJournalComponent,
    ViewJournalComponent,
    DeleteVendorComponent,
    ViewCirculationComponent,
    AddDamageComponent,
    ViewDamageComponent
  ],
  imports: [
    CommonModule,
    LmsRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatButtonModule,
     MatToolbarModule,
    MatTabsModule,
    MatExpansionModule,
    MatListModule,
    MatSidenavModule,
    MatIconModule,
    MatFormFieldModule,
    MatCardModule, 
    MatProgressSpinnerModule,
    MatSelectModule,
    MatTableModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatInputModule,
    MatProgressBarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
  ]
})
export class LmsModule { }
