import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';                    // ✅ For [(ngModel)]
import { HttpClientModule } from '@angular/common/http';        // ✅ For HttpClient in service

import { FcmsRoutingModule } from './fcms-routing.module';
import { FcmsComponent } from './fcms.component';
import { BudgetButtonComponent } from './components/budget-button/budget-button.component';
import { BudgetNavbarComponent } from './components/budget-navbar/budget-navbar.component';
import { BudgetApproveComponent } from './components/budget-approve/budget-approve.component';
import { AddPaymentModeComponent } from './components/add-payment-mode/add-payment-mode.component';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  declarations: [
    FcmsComponent,
    BudgetButtonComponent,
    BudgetNavbarComponent,
    BudgetApproveComponent,
    AddPaymentModeComponent
  ],
  imports: [
    CommonModule,
    FormsModule,           // ✅ Required for two-way binding
    HttpClientModule,      // ✅ Required for HTTP requests
    FcmsRoutingModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule
  ]
})
export class FcmsModule { }
