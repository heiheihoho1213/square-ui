import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';

import { MuiModalRef } from '../modal-ref';
import { MUI_MODAL_DATA } from '../modal-token';
import { TranslatePipeMock } from '../../../mock';

import { ModalConfirmComponent } from './modal-confirm.component';

describe('ModalConfirmComponent', () => {
  let component: ModalConfirmComponent;
  let fixture: ComponentFixture<ModalConfirmComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        ModalConfirmComponent,
        TranslatePipeMock,
      ],
      providers: [
        {
          provide: MuiModalRef,
          useValue: {
            beforeClose: new Subject(),
          },
        },
        {
          provide: MUI_MODAL_DATA,
          useValue: {},
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalConfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
