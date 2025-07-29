import { Component } from '@angular/core';
import { TableIdService } from '../../services/table-id.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-table-id',
  templateUrl: './table-id.component.html',
  styleUrls: ['./table-id.component.css']
})
export class TableIdComponent {
  /*tableList: any[] = [];
  errorMsg = '';
  loading = false;

  constructor(private tableIdService: TableIdService) {}

  fetchAllKeys() {
  this.loading = true;
  this.errorMsg = '';
  this.tableIdService.getAllTableKeys().subscribe({
    next: res => {
      console.log('API Response:', res);
      // Wrap single object into array
      this.tableList = res ? [res] : [];
      this.loading = false;
    },
    error: err => {
      this.errorMsg = 'Failed to fetch data.';
      console.error(err);
      this.loading = false;
    }
  });
}
  */
  getForm: FormGroup;
  updateForm: FormGroup;
  fetchedData: any = null;
  message = '';
  error = '';

  constructor(private fb: FormBuilder, private tableService: TableIdService) {
    // Form to input tableName for GET
    this.getForm = this.fb.group({
      tableName: ['', Validators.required]
    });

    // Form to update maxPrimaryKey
    this.updateForm = this.fb.group({
      tableName: [{ value: '', disabled: true }, Validators.required],
      maxPrimaryKey: ['', [Validators.required, Validators.pattern('^[0-9]+$')]]
    });
  }

  // 🔍 Fetch table data using user-entered tableName
  onFetch() {
    const tableName = this.getForm.value.tableName;
    this.message = '';
    this.error = '';

    this.tableService.getTableIdMaxkeyByName(tableName).subscribe({
      next: (res) => {
        this.fetchedData = res;
        this.updateForm.patchValue({
          tableName: res.tableName,
          maxPrimaryKey: res.maxPrimaryKey
        });
      },
      error: () => {
        this.error = `No data found for table "${tableName}"`;
        this.fetchedData = null;
      }
    });
  }

  // ✏️ Update maxPrimaryKey via PUT
  onUpdate() {
    if (this.updateForm.valid) {
      const updatedData = {
        tableName: this.updateForm.getRawValue().tableName,
        maxPrimaryKey: this.updateForm.value.maxPrimaryKey
      };

      this.tableService.updateTableIdMaxkey(updatedData).subscribe({
        next: (res) => {
          this.message = res;
          this.error = '';
        },
        error: (err) => {
          this.error = 'Update failed: ' + err.message;
          this.message = '';
        }
      });
    }
  }
}
