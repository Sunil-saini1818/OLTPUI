import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileActionComponentComponent } from './file-action-component.component';

describe('FileActionComponentComponent', () => {
  let component: FileActionComponentComponent;
  let fixture: ComponentFixture<FileActionComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FileActionComponentComponent]
    });
    fixture = TestBed.createComponent(FileActionComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
