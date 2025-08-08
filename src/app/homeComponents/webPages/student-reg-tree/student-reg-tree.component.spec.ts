import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentRegTreeComponent } from './student-reg-tree.component';

describe('StudentRegTreeComponent', () => {
  let component: StudentRegTreeComponent;
  let fixture: ComponentFixture<StudentRegTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentRegTreeComponent]
    });
    fixture = TestBed.createComponent(StudentRegTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
