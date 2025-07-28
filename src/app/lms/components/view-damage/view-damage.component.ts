import { Component, OnInit } from '@angular/core';
import { ViewDamageService } from '../../services/view-damage.service'
import { MatSelectChange } from '@angular/material/select'; // ✅ Import this for Angular Material select

@Component({
  selector: 'app-view-damage',
  templateUrl: './view-damage.component.html',
  styleUrls: ['./view-damage.component.css']
})
export class ViewDamageComponent implements OnInit {
  damageType: string = 'select';
  books: any[] = [];
  items: any[] = [];
  showBooks = false;
  showItems = false;

  // Table column definitions for Angular Material
  bookColumns: string[] = ['accessionNo', 'issuable', 'isbn', 'title'];
  itemColumns: string[] = ['accessionNo', 'typ', 'issuable', 'title'];

  constructor(private damageService: ViewDamageService) {}

  ngOnInit(): void {}

  // ✅ Updated to handle MatSelectChange instead of native Event
  onTypeChange(event: MatSelectChange): void {
    this.damageType = event.value;
    this.books = [];
    this.items = [];
    this.showBooks = false;
    this.showItems = false;

    if (this.damageType === 'book') {
      this.damageService.getBookDamage().subscribe(data => {
        this.books = data;
        this.showBooks = true;
      });
    } else if (this.damageType === 'other') {
      this.damageService.getItemDamage().subscribe(data => {
        this.items = data;
        this.showItems = true;
      });
    }
  }
}
