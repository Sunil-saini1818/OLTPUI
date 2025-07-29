import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrievanceDisplayComponent } from './grievance-display.component';

describe('GrievanceDisplayComponent', () => {
  let component: GrievanceDisplayComponent;
  let fixture: ComponentFixture<GrievanceDisplayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrievanceDisplayComponent]
    });
    fixture = TestBed.createComponent(GrievanceDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
