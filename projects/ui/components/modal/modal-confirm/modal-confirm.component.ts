import {
  Component,
  Inject,
} from '@angular/core';

import { MUI_MODAL_DATA } from '../modal-token';
import { MuiModalRef } from '../modal-ref';

@Component({
  templateUrl: './modal-confirm.component.html',
  styleUrls: ['./modal-confirm.component.sass'],
})
export class ModalConfirmComponent {
  message: string;
  confirmContent: string;
  confirmType: string;
  emitAll: boolean;

  constructor(
    @Inject(MUI_MODAL_DATA) data,
    public modalRef: MuiModalRef,
  ) {
    this.message = data.message;
    this.confirmContent = data.confirmContent || 'MUI.COMMON.CONFIRM';
    this.confirmType = data.confirmType || 'primary';
    this.emitAll = data.emitAll;
  }

  confirm() {
    this.modalRef.close(true);
  }

  cancel() {
    if (this.emitAll) {
      this.modalRef.close(false);
    } else {
      this.modalRef.cancel();
    }
  }
}
