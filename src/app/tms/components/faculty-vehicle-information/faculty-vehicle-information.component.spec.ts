import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyVehicleInformationComponent } from './faculty-vehicle-information.component';

describe('FacultyVehicleInformationComponent', () => {
  let component: FacultyVehicleInformationComponent;
  let fixture: ComponentFixture<FacultyVehicleInformationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacultyVehicleInformationComponent]
    });
    fixture = TestBed.createComponent(FacultyVehicleInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
