import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultiesOnRouteComponent } from './faculties-on-route.component';

describe('FacultiesOnRouteComponent', () => {
  let component: FacultiesOnRouteComponent;
  let fixture: ComponentFixture<FacultiesOnRouteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FacultiesOnRouteComponent]
    });
    fixture = TestBed.createComponent(FacultiesOnRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
