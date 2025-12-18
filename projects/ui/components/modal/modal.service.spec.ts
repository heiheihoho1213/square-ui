import { Router } from '@angular/router';
import { TestBed, inject } from '@angular/core/testing';
import { EventEmitter } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';

import { MuiModalService } from './modal.service';
import { MuiTranslateService } from '../i18n/i18n.module';


describe('ModalService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MuiModalService,
        {
          provide: Router,
          useValue: {
            events: new EventEmitter(),
          },
        },
        {
          provide: Overlay,
          useValue: {},
        },
        {
          provide: MuiTranslateService,
          useValue: {},
        },
      ],
    });
  });

  it('should be created', inject([MuiModalService, Router], (service: MuiModalService, router: Router) => {
    expect(service).toBeTruthy();
  }));
});
