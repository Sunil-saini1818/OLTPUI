import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimetableTreeComponent } from './timetable-tree.component';

describe('TimetableTreeComponent', () => {
  let component: TimetableTreeComponent;
  let fixture: ComponentFixture<TimetableTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimetableTreeComponent]
    });
    fixture = TestBed.createComponent(TimetableTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
