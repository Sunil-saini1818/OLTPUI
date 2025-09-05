import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentsOnRouteComponent } from './students-on-route.component';

describe('StudentsOnRouteComponent', () => {
  let component: StudentsOnRouteComponent;
  let fixture: ComponentFixture<StudentsOnRouteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentsOnRouteComponent]
    });
    fixture = TestBed.createComponent(StudentsOnRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
