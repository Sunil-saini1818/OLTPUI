import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthVehicleEntryComponent } from './auth-vehicle-entry.component';

describe('AuthVehicleEntryComponent', () => {
  let component: AuthVehicleEntryComponent;
  let fixture: ComponentFixture<AuthVehicleEntryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthVehicleEntryComponent]
    });
    fixture = TestBed.createComponent(AuthVehicleEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
