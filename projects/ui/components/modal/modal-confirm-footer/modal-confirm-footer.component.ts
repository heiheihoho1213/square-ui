import {
  Component,
  Input,
  OnInit,
} from '@angular/core';

import { MuiModalRef } from '../modal-ref';

@Component({
  selector: 'mui-modal-confirm-footer',
  templateUrl: './modal-confirm-footer.component.html',
  styleUrls: ['./modal-confirm-footer.component.sass'],
})
export class ModalConfirmFooterComponent implements OnInit {
  @Input() disabled = false;
  @Input() confirmContent = 'MUI.COMMON.CONFIRM';
  @Input() confirmType = 'primary';
  constructor(public modalRef: MuiModalRef) { }

  ngOnInit() {
  }

}
