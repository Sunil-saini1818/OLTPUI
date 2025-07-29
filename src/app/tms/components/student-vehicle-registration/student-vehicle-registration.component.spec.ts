import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentVehicleRegistrationComponent } from './student-vehicle-registration.component';

describe('StudentVehicleRegistrationComponent', () => {
  let component: StudentVehicleRegistrationComponent;
  let fixture: ComponentFixture<StudentVehicleRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentVehicleRegistrationComponent]
    });
    fixture = TestBed.createComponent(StudentVehicleRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
