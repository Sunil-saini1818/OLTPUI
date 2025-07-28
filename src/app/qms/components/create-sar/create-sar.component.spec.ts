import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSarComponent } from './create-sar.component';

describe('CreateSarComponent', () => {
  let component: CreateSarComponent;
  let fixture: ComponentFixture<CreateSarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateSarComponent]
    });
    fixture = TestBed.createComponent(CreateSarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
