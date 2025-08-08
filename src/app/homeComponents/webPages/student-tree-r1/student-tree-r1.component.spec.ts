import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentTreeR1Component } from './student-tree-r1.component';

describe('StudentTreeR1Component', () => {
  let component: StudentTreeR1Component;
  let fixture: ComponentFixture<StudentTreeR1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentTreeR1Component]
    });
    fixture = TestBed.createComponent(StudentTreeR1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
