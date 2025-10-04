import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentProvisionalRegistrationComponent } from './student-provisional-registration.component';

describe('StudentProvisionalRegistrationComponent', () => {
  let component: StudentProvisionalRegistrationComponent;
  let fixture: ComponentFixture<StudentProvisionalRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentProvisionalRegistrationComponent]
    });
    fixture = TestBed.createComponent(StudentProvisionalRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
