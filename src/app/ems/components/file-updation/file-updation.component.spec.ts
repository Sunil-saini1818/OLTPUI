import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileUpdationComponent } from './file-updation.component';

describe('FileUpdationComponent', () => {
  let component: FileUpdationComponent;
  let fixture: ComponentFixture<FileUpdationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FileUpdationComponent]
    });
    fixture = TestBed.createComponent(FileUpdationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
