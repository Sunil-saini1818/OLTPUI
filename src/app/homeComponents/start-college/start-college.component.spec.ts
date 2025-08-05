import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartCollegeComponent } from './start-college.component';

describe('StartCollegeComponent', () => {
  let component: StartCollegeComponent;
  let fixture: ComponentFixture<StartCollegeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StartCollegeComponent]
    });
    fixture = TestBed.createComponent(StartCollegeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
