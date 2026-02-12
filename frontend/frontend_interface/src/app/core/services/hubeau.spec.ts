import { TestBed } from '@angular/core/testing';

import { Hubeau } from './hubeau';

describe('Hubeau', () => {
  let service: Hubeau;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Hubeau);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
