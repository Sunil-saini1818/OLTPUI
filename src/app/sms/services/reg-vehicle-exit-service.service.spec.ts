import { TestBed } from '@angular/core/testing';
import { RegVehicleExitService } from './reg-vehicle-exit-service.service';



describe('RegVehicleExitServiceService', () => {
  let service: RegVehicleExitService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegVehicleExitService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
