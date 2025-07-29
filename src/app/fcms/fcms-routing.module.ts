import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FcmsComponent } from './fcms.component';
import { BudgetApproveComponent } from './components/budget-approve/budget-approve.component';
import { BudgetButtonComponent } from './components/budget-button/budget-button.component';
import { AddPaymentModeComponent } from './components/add-payment-mode/add-payment-mode.component'; // ✅ Added import

const routes: Routes = [
  {
    path: '',
    component: FcmsComponent,
    children: [
      {
        path: 'budget-approve',
        component: BudgetApproveComponent,
      },
      {
        path: 'budget-button',
        component: BudgetButtonComponent,
      },
     {
        path: 'add-payment-mode',
        component: AddPaymentModeComponent, // ✅ Added route
      }, 
      // 🔧 Add more child routes as needed
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FcmsRoutingModule {}
