import { Component } from '@angular/core';
import { PaymentModeService, PaymentMode } from '../../services/payment-mode.service';

@Component({
  selector: 'app-add-payment-mode',
  templateUrl: './add-payment-mode.component.html',
    styleUrls: ['./add-payment-mode.component.css']
})
export class AddPaymentModeComponent {
  newMode: PaymentMode = {
    pmId: '',
    pnName: ''
  };

  constructor(private paymentModeService: PaymentModeService) {}

  addPaymentMode() {
    if (!this.newMode.pmId || !this.newMode.pnName) {
      alert('Both Mode ID and Name are required.');
      return;
    }
    this.paymentModeService.addPaymentMode(this.newMode).subscribe({
      next: (res) => {
        console.log('Added:', res); // res is now plain text string
        alert(res); // show the exact server message
        this.newMode = { pmId: '', pnName: '' }; // Reset form
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Failed to add payment mode.');
      }
    });

  }
}
