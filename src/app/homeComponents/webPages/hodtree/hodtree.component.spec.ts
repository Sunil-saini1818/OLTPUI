import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HODTreeComponent } from './hodtree.component';

describe('HODTreeComponent', () => {
  let component: HODTreeComponent;
  let fixture: ComponentFixture<HODTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HODTreeComponent]
    });
    fixture = TestBed.createComponent(HODTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
