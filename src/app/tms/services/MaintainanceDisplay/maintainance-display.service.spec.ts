import { TestBed } from '@angular/core/testing';

import { MaintainanceDisplayService } from './maintainance-display.service';

describe('MaintainanceDisplayService', () => {
  let service: MaintainanceDisplayService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MaintainanceDisplayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
