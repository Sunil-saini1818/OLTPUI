import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitVisitorComponent } from './submit-visitor.component';

describe('SubmitVisitorComponent', () => {
  let component: SubmitVisitorComponent;
  let fixture: ComponentFixture<SubmitVisitorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubmitVisitorComponent]
    });
    fixture = TestBed.createComponent(SubmitVisitorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
