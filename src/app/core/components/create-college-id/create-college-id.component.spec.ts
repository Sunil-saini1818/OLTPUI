import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCollegeIdComponent } from './create-college-id.component';

describe('CreateCollegeIdComponent', () => {
  let component: CreateCollegeIdComponent;
  let fixture: ComponentFixture<CreateCollegeIdComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateCollegeIdComponent]
    });
    fixture = TestBed.createComponent(CreateCollegeIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
