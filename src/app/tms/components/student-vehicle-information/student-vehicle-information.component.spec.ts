import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentVehicleInformationComponent } from './student-vehicle-information.component';

describe('StudentVehicleInformationComponent', () => {
  let component: StudentVehicleInformationComponent;
  let fixture: ComponentFixture<StudentVehicleInformationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentVehicleInformationComponent]
    });
    fixture = TestBed.createComponent(StudentVehicleInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
