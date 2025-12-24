import { TestBed } from '@angular/core/testing';

import { DtaStoServiceService } from './dta-sto-service.service';

describe('DtaStoServiceService', () => {
  let service: DtaStoServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DtaStoServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
