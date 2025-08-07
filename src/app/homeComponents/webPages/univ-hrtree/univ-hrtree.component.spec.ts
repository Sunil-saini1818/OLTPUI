import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnivHRTreeComponent } from './univ-hrtree.component';

describe('UnivHRTreeComponent', () => {
  let component: UnivHRTreeComponent;
  let fixture: ComponentFixture<UnivHRTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnivHRTreeComponent]
    });
    fixture = TestBed.createComponent(UnivHRTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
