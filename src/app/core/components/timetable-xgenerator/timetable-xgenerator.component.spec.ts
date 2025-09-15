import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimetableXGeneratorComponent } from './timetable-xgenerator.component';

describe('TimetableXGeneratorComponent', () => {
  let component: TimetableXGeneratorComponent;
  let fixture: ComponentFixture<TimetableXGeneratorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimetableXGeneratorComponent]
    });
    fixture = TestBed.createComponent(TimetableXGeneratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
