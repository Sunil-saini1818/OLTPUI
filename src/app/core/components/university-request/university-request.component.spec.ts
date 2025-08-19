import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversityRequestComponent } from './university-request.component';

describe('UniversityRequestComponent', () => {
  let component: UniversityRequestComponent;
  let fixture: ComponentFixture<UniversityRequestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UniversityRequestComponent]
    });
    fixture = TestBed.createComponent(UniversityRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
