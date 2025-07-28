import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcceptSurveyComponent } from './accept-survey.component';

describe('AcceptSurveyComponent', () => {
  let component: AcceptSurveyComponent;
  let fixture: ComponentFixture<AcceptSurveyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AcceptSurveyComponent]
    });
    fixture = TestBed.createComponent(AcceptSurveyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
