import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TPMSAdminComponent } from './tpmsadmin.component';

describe('TPMSAdminComponent', () => {
  let component: TPMSAdminComponent;
  let fixture: ComponentFixture<TPMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TPMSAdminComponent]
    });
    fixture = TestBed.createComponent(TPMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
