import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmsAdminTreeComponent } from './ems-admin-tree.component';

describe('EmsAdminTreeComponent', () => {
  let component: EmsAdminTreeComponent;
  let fixture: ComponentFixture<EmsAdminTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmsAdminTreeComponent]
    });
    fixture = TestBed.createComponent(EmsAdminTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
