import { Component, OnInit } from '@angular/core';
import {
  RoomMasterPlanServiceService,
  AreaDetail,
  BlockDetail,
  RoomPlan,
  RoomAllocation,
  BlockWiseRoomPlan
} from '../../services/room-master-plan-service.service';

@Component({
  selector: 'app-room-master-plan',
  templateUrl: './view-master-plan.component.html',
  styleUrls: ['./view-master-plan.component.css']
})
export class ViewMasterPlanComponent implements OnInit {

  totalArea: number = 0;
  areaDetails: AreaDetail[] = [];
  blockDetails: BlockDetail[] = [];
  roomPlan: RoomPlan[] = [];
  roomAllocation: RoomAllocation[] = [];
  blockWiseRoomPlan: BlockWiseRoomPlan[] = [];
  blocks: string[] = [];

  selectedBlockName: string = '';

  collegeBaId = '';
  message = '';

  loading: boolean = false;
  error: string = '';

  constructor(
    private planService: RoomMasterPlanServiceService
  ) {}

  ngOnInit(): void {

    // No automatic loading now

  }

  loadMasterPlan(): void {

    if (!this.collegeBaId) {

      this.message = 'Enter College ID';

      return;
    }

    this.message = '';
    this.error = '';

    // Total Area

    this.planService.getTotalArea(this.collegeBaId).subscribe({

      next: (total) => {

        this.totalArea = total;
      },

      error: (err) => {

        this.message = 'College ID does not exist';

        this.totalArea = 0;

        console.error(err);
      }
    });

    // Area Details

    this.planService.getAreaDetails(this.collegeBaId).subscribe({

      next: (data) => {

        this.areaDetails = data;
      },

      error: (err) => {

        this.areaDetails = [];

        console.error(err);
      }
    });

    // Block Details

    this.planService.getBlockDetails(this.collegeBaId).subscribe({

      next: (data) => {

        this.blockDetails = data;
      },

      error: (err) => {

        this.blockDetails = [];

        console.error(err);
      }
    });

    // Room Plan

    this.planService.getRoomPlan(this.collegeBaId).subscribe({

      next: (data) => {

        this.roomPlan = data;
      },

      error: (err) => {

        this.roomPlan = [];

        console.error(err);
      }
    });

    // Room Allocation

    this.planService.getRoomAllocation(this.collegeBaId).subscribe({

      next: (data) => {

        this.roomAllocation = data;
      },

      error: (err) => {

        this.roomAllocation = [];

        console.error(err);
      }
    });

    // Blocks

    this.planService.getBlocks(this.collegeBaId).subscribe({

      next: (data) => {

        this.blocks = data;

        if (this.blocks.length > 0) {

          this.selectedBlockName = this.blocks[0];

          this.loadBlockWiseRoomPlan(this.selectedBlockName);
        }
      },

      error: (err) => {

        this.blocks = [];

        console.error(err);
      }
    });
  }

  loadBlockWiseRoomPlan(blockName: string): void {

    this.selectedBlockName = blockName;

    this.planService
      .getBlockWiseRoomPlan(this.collegeBaId, blockName)
      .subscribe({

        next: (data) => {

          this.blockWiseRoomPlan = data;
        },

        error: (err) => {

          this.blockWiseRoomPlan = [];

          console.error(err);
        }
      });
  }
  
  onBlockChange(blockName: string): void {

    this.loadBlockWiseRoomPlan(blockName);

  }

  printPage(): void {

    window.print();

  }

}