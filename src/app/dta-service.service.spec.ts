import { TestBed } from '@angular/core/testing';

import { DtaServiceService } from './dta-service.service';

describe('DtaServiceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DtaServiceService = TestBed.inject(DtaServiceService);
    expect(service).toBeTruthy();
  });
});
