import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitorExitComponent } from './visitor-exit.component';

describe('VisitorExitComponent', () => {
  let component: VisitorExitComponent;
  let fixture: ComponentFixture<VisitorExitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VisitorExitComponent]
    });
    fixture = TestBed.createComponent(VisitorExitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
