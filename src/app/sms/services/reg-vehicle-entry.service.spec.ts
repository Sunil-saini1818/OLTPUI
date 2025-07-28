import { TestBed } from '@angular/core/testing';
import { RegVehicleEntry } from './reg-vehicle-entry.service';


describe('RegVehicleEntryService', () => {
  let service: RegVehicleEntry;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegVehicleEntry);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
