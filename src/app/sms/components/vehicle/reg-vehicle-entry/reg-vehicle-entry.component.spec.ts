import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegVehicleEntryComponent } from './reg-vehicle-entry.component';

describe('RegVehicleEntryComponent', () => {
  let component: RegVehicleEntryComponent;
  let fixture: ComponentFixture<RegVehicleEntryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegVehicleEntryComponent]
    });
    fixture = TestBed.createComponent(RegVehicleEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
