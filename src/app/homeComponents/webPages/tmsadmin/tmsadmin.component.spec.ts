import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TMSAdminComponent } from './tmsadmin.component';

describe('TMSAdminComponent', () => {
  let component: TMSAdminComponent;
  let fixture: ComponentFixture<TMSAdminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TMSAdminComponent]
    });
    fixture = TestBed.createComponent(TMSAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
