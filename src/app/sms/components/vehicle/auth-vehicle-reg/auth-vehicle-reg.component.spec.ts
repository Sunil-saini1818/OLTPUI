import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthVehicleRegComponent } from './auth-vehicle-reg.component';

describe('AuthVehicleRegComponent', () => {
  let component: AuthVehicleRegComponent;
  let fixture: ComponentFixture<AuthVehicleRegComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthVehicleRegComponent]
    });
    fixture = TestBed.createComponent(AuthVehicleRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
