import { TestBed, inject } from '@angular/core/testing';

import { MultiSelectStoreService } from './multi-select-store.service';

describe('MultiSelectStoreService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MultiSelectStoreService]
    });
  });

  it('should be created', inject([MultiSelectStoreService], (service: MultiSelectStoreService) => {
    expect(service).toBeTruthy();
  }));
});
