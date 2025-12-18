import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslatePipeMock } from './../../../mock';
import { MuiModalRef } from '../modal-ref';

import { ModalConfirmFooterComponent } from './modal-confirm-footer.component';

describe('ModalComfirmFooterComponent', () => {
  let component: ModalConfirmFooterComponent;
  let fixture: ComponentFixture<ModalConfirmFooterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        ModalConfirmFooterComponent,
        TranslatePipeMock,
      ],
      providers: [
        {
          provide: MuiModalRef,
          useValue: {},
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalConfirmFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
