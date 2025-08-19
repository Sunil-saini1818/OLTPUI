import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateUniIdComponent } from './create-uni-id.component';

describe('CreateUniIdComponent', () => {
  let component: CreateUniIdComponent;
  let fixture: ComponentFixture<CreateUniIdComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateUniIdComponent]
    });
    fixture = TestBed.createComponent(CreateUniIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
