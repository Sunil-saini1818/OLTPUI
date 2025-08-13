import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SemesterDateComponent } from './semester-date.component';

describe('SemesterDateComponent', () => {
  let component: SemesterDateComponent;
  let fixture: ComponentFixture<SemesterDateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SemesterDateComponent]
    });
    fixture = TestBed.createComponent(SemesterDateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
