import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExStudentComponent } from './ex-student.component';

describe('ExStudentComponent', () => {
  let component: ExStudentComponent;
  let fixture: ComponentFixture<ExStudentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExStudentComponent]
    });
    fixture = TestBed.createComponent(ExStudentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
