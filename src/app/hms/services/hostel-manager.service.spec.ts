import { TestBed } from '@angular/core/testing';

import { HostelManagerService } from './hostel-manager.service';

describe('HostelServiceService', () => {
  let service: HostelManagerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HostelManagerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
