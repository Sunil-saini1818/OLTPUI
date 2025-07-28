import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegVehicleExitComponent } from './reg-vehicle-exit.component';

describe('RegVehicleExitComponent', () => {
  let component: RegVehicleExitComponent;
  let fixture: ComponentFixture<RegVehicleExitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegVehicleExitComponent]
    });
    fixture = TestBed.createComponent(RegVehicleExitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
