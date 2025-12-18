import { TestBed, inject } from '@angular/core/testing';

import { SelectStoreService } from './select-store.service';

describe('SelectStoreService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SelectStoreService],
    });
  });

  it('should be created', inject([SelectStoreService], (service: SelectStoreService) => {
    expect(service).toBeTruthy();
  }));
});
