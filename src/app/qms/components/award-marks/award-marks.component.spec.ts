import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwardMarksComponent } from './award-marks.component';

describe('AwardMarksComponent', () => {
  let component: AwardMarksComponent;
  let fixture: ComponentFixture<AwardMarksComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AwardMarksComponent]
    });
    fixture = TestBed.createComponent(AwardMarksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
