import { TestBed } from '@angular/core/testing';

import { QmsService1 } from './qms.service1';

describe('QmsService1', () => {
  let service: QmsService1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QmsService1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
