import { TestBed } from '@angular/core/testing';

import { ViewDamageService } from './view-damage.service';

describe('ViewDamageService', () => {
  let service: ViewDamageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ViewDamageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
