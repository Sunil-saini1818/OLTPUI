import { Component } from '@angular/core';
import { DamageService, DamageBook, DamageItem } from '../../services/damage.service';

interface DamageFormData {
  accessionNo: string;
  itemType: 'book' | 'item' | '';
  itomno: number | null;
  issuable: number;
}

@Component({
  selector: 'app-add-damage',
  templateUrl: './add-damage.component.html',
  styleUrls: ['./add-damage.component.css']
})
export class AddDamageComponent {
  damageData: DamageFormData = {
    accessionNo: '',
    itemType: '',
   itomno: null,
    issuable: 0
  };

  message: string = '';
  error: string = '';

  constructor(private damageService: DamageService) {}

  onSubmit(): void {
    this.message = '';
    this.error = '';

    const { accessionNo, itemType, itomno, issuable } = this.damageData;

    // Basic validation
    if (!accessionNo || !itemType) {
      this.error = 'Please fill all required fields.';
      return;
    }

    if (itemType === 'book') {
      const book: DamageBook = { accessionNo, issuable };
      this.damageService.addDamageBook(book).subscribe({
        next: (res) => this.message = res,
        error: () => this.error = 'Failed to add damaged book.'
      });
    } else {
      if (!itomno) {
        this.error = 'Item number is required for items.';
        return;
      }

      const item: DamageItem = {
        itomno: itomno,
        accessionno: accessionNo,
        issuable: issuable
      };
      this.damageService.addDamageItem(item).subscribe({
        next: (res) => this.message = res,
        error: () => this.error = 'Failed to add damaged item.'
      });
    }
  }
}
