import { TestBed } from '@angular/core/testing';

import { AuthVehicleEntryService } from './auth-vehicle-entryexit.service';

describe('AuthVehicleEntryService', () => {
  let service: AuthVehicleEntryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthVehicleEntryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
