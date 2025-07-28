import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraduateAttributesComponent } from './graduate-attributes.component';

describe('GraduateAttributesComponent', () => {
  let component: GraduateAttributesComponent;
  let fixture: ComponentFixture<GraduateAttributesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GraduateAttributesComponent]
    });
    fixture = TestBed.createComponent(GraduateAttributesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
