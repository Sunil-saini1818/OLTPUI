import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Apply4VacancyComponent } from './apply4-vacancy.component';

describe('Apply4VacancyComponent', () => {
  let component: Apply4VacancyComponent;
  let fixture: ComponentFixture<Apply4VacancyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Apply4VacancyComponent]
    });
    fixture = TestBed.createComponent(Apply4VacancyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
