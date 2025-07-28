import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedPapersComponent } from './approved-paper.component';

describe('ApprovedPaperComponent', () => {
  let component: ApprovedPapersComponent;
  let fixture: ComponentFixture<ApprovedPapersComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApprovedPapersComponent]
    });
    fixture = TestBed.createComponent(ApprovedPapersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
