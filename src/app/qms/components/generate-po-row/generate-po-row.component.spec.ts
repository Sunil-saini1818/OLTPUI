import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratePoRowComponent } from './generate-po-row.component';

describe('GeneratePoRowComponent', () => {
  let component: GeneratePoRowComponent;
  let fixture: ComponentFixture<GeneratePoRowComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GeneratePoRowComponent]
    });
    fixture = TestBed.createComponent(GeneratePoRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
