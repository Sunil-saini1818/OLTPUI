import { Component, OnInit } from '@angular/core';
import { RoomMasterPlanServiceService, AreaDetail, BlockDetail, RoomPlan, RoomAllocation, BlockWiseRoomPlan } from '../../services/room-master-plan-service.service'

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

  loading: boolean = false;
  error: string = '';

  constructor(private planService: RoomMasterPlanServiceService) {}

  ngOnInit() {
    this.loading = true;
    this.error = '';

    // Fetch all initial data in parallel
    this.planService.getTotalArea().subscribe({
      next: (total) => this.totalArea = total,
      error: (err) => this.error = 'Failed to load total area'
    });

    this.planService.getAreaDetails().subscribe({
      next: (data) => this.areaDetails = data,
      error: (err) => this.error = 'Failed to load area details'
    });

    this.planService.getBlockDetails().subscribe({
      next: (data) => this.blockDetails = data,
      error: (err) => this.error = 'Failed to load block details'
    });

    this.planService.getRoomPlan().subscribe({
      next: (data) => this.roomPlan = data,
      error: (err) => this.error = 'Failed to load room plan'
    });

    this.planService.getRoomAllocation().subscribe({
      next: (data) => this.roomAllocation = data,
      error: (err) => this.error = 'Failed to load room allocation'
    });

    this.planService.getBlocks().subscribe({
      next: (data) => {
        this.blocks = data;
        this.selectedBlockName = this.blocks.length ? this.blocks[0] : '';
        if (this.selectedBlockName) {
          this.loadBlockWiseRoomPlan(this.selectedBlockName);
        }
      },
      error: (err) => this.error = 'Failed to load blocks'
    });

    this.loading = false;
  }

  loadBlockWiseRoomPlan(blockName: string) {
    this.selectedBlockName = blockName;
    this.planService.getBlockWiseRoomPlan(blockName).subscribe({
      next: (data) => this.blockWiseRoomPlan = data,
      error: (err) => this.error = `Failed to load room plan for block ${blockName}`
    });
  }

  onBlockChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.loadBlockWiseRoomPlan(selectElement.value);
  }

  printPage() {
    window.print();
  }
}
