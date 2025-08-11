import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCollegeHRComponent } from './create-college-hr.component';

describe('CreateCollegeHRComponent', () => {
  let component: CreateCollegeHRComponent;
  let fixture: ComponentFixture<CreateCollegeHRComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateCollegeHRComponent]
    });
    fixture = TestBed.createComponent(CreateCollegeHRComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
