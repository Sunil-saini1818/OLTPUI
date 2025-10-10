import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentListFormatComponent } from './student-list-format.component';

describe('StudentListFormatComponent', () => {
  let component: StudentListFormatComponent;
  let fixture: ComponentFixture<StudentListFormatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentListFormatComponent]
    });
    fixture = TestBed.createComponent(StudentListFormatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
