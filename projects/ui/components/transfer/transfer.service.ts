import { Injectable } from '@angular/core';

export class TransferItem<T> {
  value: T;
  checked: boolean;
  selected: boolean;

  constructor(value: T) {
    this.value = value;
    this.checked = false;
    this.selected = false;
  }
}


@Injectable()
export class TransferService {

  constructor() { }

  selectItems(items: TransferItem<any>[]) {
    items.forEach((item) => {
      item.selected = true;
      item.checked = false;
    });
  }

  unselectedItem(items: TransferItem<any>[]) {
    items.forEach((item) => {
      item.selected = false;
      item.checked = false;
    });
  }
}
