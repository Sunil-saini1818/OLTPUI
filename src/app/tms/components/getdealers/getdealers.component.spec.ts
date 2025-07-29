import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetdealersComponent } from './getdealers.component';

describe('GetdealersComponent', () => {
  let component: GetdealersComponent;
  let fixture: ComponentFixture<GetdealersComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GetdealersComponent]
    });
    fixture = TestBed.createComponent(GetdealersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
