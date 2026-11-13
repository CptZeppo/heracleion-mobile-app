import { TestBed } from '@angular/core/testing';
import { ArgentService } from './argentService';

describe('ArgentService', () => {
  let service: ArgentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArgentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
