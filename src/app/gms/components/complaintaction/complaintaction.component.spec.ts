import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComplaintactionComponent } from './complaintaction.component';

describe('ComplaintactionComponent', () => {
  let component: ComplaintactionComponent;
  let fixture: ComponentFixture<ComplaintactionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComplaintactionComponent]
    });
    fixture = TestBed.createComponent(ComplaintactionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
