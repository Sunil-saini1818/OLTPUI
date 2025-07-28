import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitorVehicleExitComponent } from './visitor-vehicle-exit.component';

describe('VisitorVehicleExitComponent', () => {
  let component: VisitorVehicleExitComponent;
  let fixture: ComponentFixture<VisitorVehicleExitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VisitorVehicleExitComponent]
    });
    fixture = TestBed.createComponent(VisitorVehicleExitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
