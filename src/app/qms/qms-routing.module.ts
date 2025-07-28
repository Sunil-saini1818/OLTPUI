// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { QmsComponent } from './qms.component';

// const routes: Routes = [{ path: '', component: QmsComponent }];

// @NgModule({
//   imports: [RouterModule.forChild(routes)],
//   exports: [RouterModule]
// })
// export class QmsRoutingModule { }



// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';

// import { QmsComponent } from './qms.component';
// import { AddfiletotemplateComponent } from './components/addfiletotemplate/addfiletotemplate.component';
// import { FileActionComponentComponent } from './components/file-action-component/file-action-component.component';
// import { GraduateAttributesComponent } from './components/graduate-attributes/graduate-attributes.component';
// import { CreateSarComponent } from './components/create-sar/create-sar.component';
// import { RecordManagerComponent } from './components/record-manager/record-manager.component';

// const routes: Routes = [
//   {
//     path: '',
//     component: QmsComponent,
//     children: [
//       { path: 'addfile', component: AddfiletotemplateComponent },
//       { path: 'file-action', component: FileActionComponentComponent },
//       { path: 'graduate-attributes', component: GraduateAttributesComponent },
//       { path: 'create-sar', component: CreateSarComponent },
//       { path: 'record-manager', component: RecordManagerComponent },
//       { path: '', redirectTo: 'record-manager', pathMatch: 'full' }, // default route
//     ]
//   }
// ];

// @NgModule({
//   imports: [RouterModule.forChild(routes)],
//   exports: [RouterModule]
// })
// export class QmsRoutingModule { }


import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { QmsComponent } from './qms.component';
import { AddfiletotemplateComponent } from './components/addfiletotemplate/addfiletotemplate.component';
import { AuthoreditComponent } from './components/authoredit/authoredit.component';
import { ApproverConsoleComponent } from './components/approver-console/approver-console.component';
import { ApproveDocumentViewComponent } from './components/approve-document-view/approve-document-view.component';
import { StatusSarComponent } from './components/status-sar/status-sar.component';
import { RecordManagerComponent } from './components/record-manager/record-manager.component';
import { ProgramOutcomeComponent } from './components/program-outcome/program-outcome.component';
import { AwardMarksComponent } from './components/award-marks/award-marks.component';
import { CreateMarksListComponent } from './components/create-marks-list/create-marks-list.component';
import { GenerateMatrixComponent } from './components/generate-matrix/generate-matrix.component';
import { GraduateAttributesComponent } from './components/graduate-attributes/graduate-attributes.component';
import { CreateSarComponent } from './components/create-sar/create-sar.component';
import { GeneratePoRowComponent } from './components/generate-po-row/generate-po-row.component';

const routes: Routes = [
  {
    path: '',
    component: QmsComponent,
   children: [
      { path: 'addfile', component: AddfiletotemplateComponent },
      { path: 'record-manager', component: RecordManagerComponent }, // Delete Template
      { path: 'authoredit', component: AuthoreditComponent },
      { path: 'program-outcome', component: ProgramOutcomeComponent },
      { path: 'award-marks', component: AwardMarksComponent },
      { path: 'create-marks-list', component: CreateMarksListComponent },
      { path: 'generate-matrix', component: GenerateMatrixComponent }, // New Route
      { path: 'reviewer', component: ApproverConsoleComponent },
      { path: 'approve-document-view', component: ApproveDocumentViewComponent },
      { path: 'view-status', component: StatusSarComponent },
      { path: 'graduate-attributes', component: GraduateAttributesComponent },
      { path: 'create-sar', component: CreateSarComponent },
      { path: 'generate-po-row', component: GeneratePoRowComponent },
     
      { path: '', redirectTo: 'addfile', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QmsRoutingModule {}
