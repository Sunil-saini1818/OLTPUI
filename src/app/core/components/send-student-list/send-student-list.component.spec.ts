import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendStudentListComponent } from './send-student-list.component';

describe('SendStudentListComponent', () => {
  let component: SendStudentListComponent;
  let fixture: ComponentFixture<SendStudentListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SendStudentListComponent]
    });
    fixture = TestBed.createComponent(SendStudentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
