import { TestBed } from '@angular/core/testing';

import { SeviciosTechService } from './sevicios-tech-service';

describe('SeviciosTechService', () => {
  let service: SeviciosTechService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeviciosTechService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
