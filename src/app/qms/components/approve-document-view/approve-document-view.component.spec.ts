import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveDocumentViewComponent } from './approve-document-view.component';

describe('ApproveDocumentViewComponent', () => {
  let component: ApproveDocumentViewComponent;
  let fixture: ComponentFixture<ApproveDocumentViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApproveDocumentViewComponent]
    });
    fixture = TestBed.createComponent(ApproveDocumentViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
