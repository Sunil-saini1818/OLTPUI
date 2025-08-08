import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OstAdminTreeComponent } from './ost-admin-tree.component';

describe('OstAdminTreeComponent', () => {
  let component: OstAdminTreeComponent;
  let fixture: ComponentFixture<OstAdminTreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OstAdminTreeComponent]
    });
    fixture = TestBed.createComponent(OstAdminTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
