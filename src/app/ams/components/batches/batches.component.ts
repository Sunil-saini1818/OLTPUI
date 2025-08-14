import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

interface Batch {
  batchId: string | number;
  branchId: {
    branchName: string;
  };
  mappingId: {
    programId: {
      programName: string;
    }
  };
  sessionName: string;
}

@Component({
  selector: 'app-batches',
  templateUrl: './batches.component.html',
  styleUrls: ['./batches.component.css']
})
export class BatchesComponent implements OnInit {

  msg: string = '';        // Equivalent to #{pc_CreateSection.msg}
  flag1: boolean = false;  // Show message
  flag2: boolean = true;   // Show table panel box

  displayedColumns: string[] = ['batchId', 'branchName', 'programName', 'sessionName'];
  dataSource = new MatTableDataSource<Batch>([]);

  ngOnInit(): void {
    // Example data - replace with actual data fetching
    this.msg = "Batch created successfully!";
    this.flag1 = true;  // show the message
    this.flag2 = true;  // show the table panel box

    const batchList: Batch[] = [
      {
        batchId: 101,
        branchId: { branchName: 'Computer Science' },
        mappingId: { programId: { programName: 'B.Tech' } },
        sessionName: '2023-2024'
      },
      {
        batchId: 102,
        branchId: { branchName: 'Business' },
        mappingId: { programId: { programName: 'MBA' } },
        sessionName: '2023-2024'
      }
      // add more batches here
    ];

    this.dataSource.data = batchList;
  }

  onRowAction(row: Batch): void {
    // This corresponds to hx:commandExRowAction, e.g. open details, edit, etc.
    console.log('Row action triggered for batch:', row.batchId);
    // implement your action here
  }
}
