import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterAuthComponent } from './enter-auth.component';

describe('EnterAuthComponent', () => {
  let component: EnterAuthComponent;
  let fixture: ComponentFixture<EnterAuthComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EnterAuthComponent]
    });
    fixture = TestBed.createComponent(EnterAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
