import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoveTimetableComponent } from './remove-timetable.component';

describe('RemoveTimetableComponent', () => {
  let component: RemoveTimetableComponent;
  let fixture: ComponentFixture<RemoveTimetableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RemoveTimetableComponent]
    });
    fixture = TestBed.createComponent(RemoveTimetableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
