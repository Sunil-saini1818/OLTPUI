import { TestBed } from '@angular/core/testing';

import { FacultyRequestBooksService } from './faculty-request-books.service';

describe('FacultyRequestBooksService', () => {
  let service: FacultyRequestBooksService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FacultyRequestBooksService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
