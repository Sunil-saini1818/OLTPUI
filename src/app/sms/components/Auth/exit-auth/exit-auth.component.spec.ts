import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExitAuthComponent } from './exit-auth.component';

describe('ExitAuthComponent', () => {
  let component: ExitAuthComponent;
  let fixture: ComponentFixture<ExitAuthComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExitAuthComponent]
    });
    fixture = TestBed.createComponent(ExitAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
