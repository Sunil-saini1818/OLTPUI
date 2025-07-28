import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitorVehicleEntryComponent } from './visitor-vehicle-entry.component';

describe('VisitorVehicleEntryComponent', () => {
  let component: VisitorVehicleEntryComponent;
  let fixture: ComponentFixture<VisitorVehicleEntryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VisitorVehicleEntryComponent]
    });
    fixture = TestBed.createComponent(VisitorVehicleEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
