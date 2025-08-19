import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegeRequestComponent } from './college-request.component';

describe('CollegeRequestComponent', () => {
  let component: CollegeRequestComponent;
  let fixture: ComponentFixture<CollegeRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CollegeRequestComponent]
    });
    fixture = TestBed.createComponent(CollegeRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
