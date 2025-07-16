import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FcmsComponent } from './fcms.component';

describe('FcmsComponent', () => {
  let component: FcmsComponent;
  let fixture: ComponentFixture<FcmsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FcmsComponent]
    });
    fixture = TestBed.createComponent(FcmsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
