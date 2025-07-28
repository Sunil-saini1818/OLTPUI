import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthVehicleExitComponent } from './auth-vehicle-exit.component';

describe('AuthVehicleExitComponent', () => {
  let component: AuthVehicleExitComponent;
  let fixture: ComponentFixture<AuthVehicleExitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthVehicleExitComponent]
    });
    fixture = TestBed.createComponent(AuthVehicleExitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
