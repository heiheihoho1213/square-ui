import { TestBed, inject } from '@angular/core/testing';

import { MuiTranslateService } from './translate.service';

describe('TranslateService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MuiTranslateService],
    });
  });

  it('should be created', inject([MuiTranslateService], (service: MuiTranslateService) => {
    expect(service).toBeTruthy();
  }));
});
