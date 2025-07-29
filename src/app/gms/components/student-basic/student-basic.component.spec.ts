import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentBasicComponent } from './student-basic.component';

describe('StudentBasicComponent', () => {
  let component: StudentBasicComponent;
  let fixture: ComponentFixture<StudentBasicComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentBasicComponent]
    });
    fixture = TestBed.createComponent(StudentBasicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
