import { TestBed } from '@angular/core/testing';

import { RoomMasterPlanServiceService } from './room-master-plan-service.service';

describe('RoomMasterPlanServiceService', () => {
  let service: RoomMasterPlanServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RoomMasterPlanServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
