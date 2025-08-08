import { ComponentFixture, TestBed } from '@angular/core/testing';

import { COETreeComponent } from './coetree.component';

describe('COETreeComponent', () => {
  let component: COETreeComponent;
  let fixture: ComponentFixture<COETreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [COETreeComponent]
    });
    fixture = TestBed.createComponent(COETreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
