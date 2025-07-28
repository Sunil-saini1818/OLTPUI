import { TestBed } from '@angular/core/testing';

import { FacilityManagerService } from './facility-manager.service';

describe('FacilityManagerService', () => {
  let service: FacilityManagerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FacilityManagerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
