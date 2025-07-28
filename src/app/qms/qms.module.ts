import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { QmsRoutingModule } from './qms-routing.module';

import { QmsComponent } from './qms.component';
import { ApproveDocumentViewComponent } from './components/approve-document-view/approve-document-view.component';
import { AwardMarksComponent } from './components/award-marks/award-marks.component';
import { CreateMarksListComponent } from './components/create-marks-list/create-marks-list.component';
import { AuthoreditComponent } from './components/authoredit/authoredit.component';
import { ApproverConsoleComponent } from './components/approver-console/approver-console.component';
import { GenerateMatrixComponent } from './components/generate-matrix/generate-matrix.component';
import { ProgramOutcomeComponent } from './components/program-outcome/program-outcome.component';
import { GeneratePoRowComponent } from './components/generate-po-row/generate-po-row.component';
import { AssignPoComponent } from './components/assign-po/assign-po.component';
import { StatusSarComponent } from './components/status-sar/status-sar.component';

// Angular Material imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatLegacyChipsModule as MatChipsModule } from '@angular/material/legacy-chips';
import { MatListModule } from '@angular/material/list';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator'; // <-- Add this!
import { AddfiletotemplateComponent } from './components/addfiletotemplate/addfiletotemplate.component';
import { CreateSarComponent } from './components/create-sar/create-sar.component';
import { GraduateAttributesComponent } from './components/graduate-attributes/graduate-attributes.component';
import { RecordManagerComponent } from './components/record-manager/record-manager.component';
import { FileActionComponentComponent } from './components/file-action-component/file-action-component.component';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatExpansionModule } from '@angular/material/expansion';

@NgModule({
  declarations: [ 
    QmsComponent,
    ApproveDocumentViewComponent,
    AwardMarksComponent,
    CreateMarksListComponent,
    AuthoreditComponent,
    ApproverConsoleComponent,
    GenerateMatrixComponent,
    ProgramOutcomeComponent,
    GeneratePoRowComponent,
    AssignPoComponent,
    StatusSarComponent,
    AddfiletotemplateComponent,
    CreateSarComponent,
    ProgramOutcomeComponent,
    RecordManagerComponent,
    FileActionComponentComponent,
    GraduateAttributesComponent
  ],
  imports: [
    CommonModule,
    QmsRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatChipsModule,
    MatListModule,
    MatSnackBarModule,
    MatProgressBarModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatPaginatorModule, // <-- Add here!
    MatSelectModule,
    MatOptionModule,    // usually MatOption is part of core module, just to be sure
    MatTabsModule,
    MatSidenavModule,
    MatExpansionModule
  ]
})
export class QmsModule { }
