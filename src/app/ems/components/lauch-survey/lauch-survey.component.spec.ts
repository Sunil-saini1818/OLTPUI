import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LauchSurveyComponent } from './lauch-survey.component';

describe('LauchSurveyComponent', () => {
  let component: LauchSurveyComponent;
  let fixture: ComponentFixture<LauchSurveyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LauchSurveyComponent]
    });
    fixture = TestBed.createComponent(LauchSurveyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
