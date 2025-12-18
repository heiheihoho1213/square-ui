import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable()
export class MuiModalRef {
  beforeClose = new Subject();
  afterClose = new Subject();

  constructor() { }

  /** confirm 不用来关闭： 考虑需要由父组件决定何时关闭 */
  confirm(data?: any) {
    this.beforeClose.next(data);
  }

  close(data?: any) {
    this.afterClose.next(data);
    this.afterClose.complete();
  }

  cancel() {
    this.afterClose.complete();
  }
}
