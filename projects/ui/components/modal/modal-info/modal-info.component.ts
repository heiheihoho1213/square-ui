import {
  Component,
  Inject,
} from '@angular/core';

import { MUI_MODAL_DATA } from '../modal-token';
import { MuiModalRef } from '../modal-ref';

@Component({
  templateUrl: './modal-info.component.html',
  styleUrls: ['./modal-info.component.sass'],
})
export class ModalInfoComponent {
  message: string;
  type: 'info' | 'error';

  constructor(
    @Inject(MUI_MODAL_DATA) data,
    public modelRef: MuiModalRef,
  ) {
    this.message = data.message;
    this.type = data.type;
  }
}
