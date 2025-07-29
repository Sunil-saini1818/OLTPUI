import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckSuggestionComponent } from './check-suggestion.component';

describe('CheckSuggestionComponent', () => {
  let component: CheckSuggestionComponent;
  let fixture: ComponentFixture<CheckSuggestionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CheckSuggestionComponent]
    });
    fixture = TestBed.createComponent(CheckSuggestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
