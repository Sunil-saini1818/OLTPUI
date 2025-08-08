import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GMSUserTreeComponent } from './gmsuser-tree.component';

describe('GMSUserTreeComponent', () => {
  let component: GMSUserTreeComponent;
  let fixture: ComponentFixture<GMSUserTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GMSUserTreeComponent]
    });
    fixture = TestBed.createComponent(GMSUserTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
