import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleFeeVerificationComponent } from './vehicle-fee-verification.component';

describe('VehicleFeeVerificationComponent', () => {
  let component: VehicleFeeVerificationComponent;
  let fixture: ComponentFixture<VehicleFeeVerificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VehicleFeeVerificationComponent]
    });
    fixture = TestBed.createComponent(VehicleFeeVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
