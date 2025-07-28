import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExitVisitorComponent } from './exit-visitor.component';

describe('ExitVisitorComponent', () => {
  let component: ExitVisitorComponent;
  let fixture: ComponentFixture<ExitVisitorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExitVisitorComponent]
    });
    fixture = TestBed.createComponent(ExitVisitorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
