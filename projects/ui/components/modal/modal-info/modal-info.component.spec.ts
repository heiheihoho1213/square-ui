import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';

import { MuiModalRef } from '../modal-ref';
import { MUI_MODAL_DATA } from '../modal-token';
import { TranslatePipeMock } from '../../../mock';

import { ModalInfoComponent } from './modal-info.component';

describe('ModalInfoComponent', () => {
  let component: ModalInfoComponent;
  let fixture: ComponentFixture<ModalInfoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        ModalInfoComponent,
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
    fixture = TestBed.createComponent(ModalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
