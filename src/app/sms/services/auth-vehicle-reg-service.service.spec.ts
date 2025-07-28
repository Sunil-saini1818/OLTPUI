import { TestBed } from '@angular/core/testing';

import { AuthVehicleRegService } from './auth-vehicle-reg-service.service';

describe('AuthVehicleRegServiceService', () => {
  let service: AuthVehicleRegService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthVehicleRegService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
