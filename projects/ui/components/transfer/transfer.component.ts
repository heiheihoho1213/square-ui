import {
  Component,
  OnInit,
  Input,
  TemplateRef,
  Output,
  EventEmitter,
  HostBinding,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

import { TransferService, TransferItem } from './transfer.service';

@Component({
  selector: 'mui-transfer',
  templateUrl: './transfer.component.html',
})
export class TransferComponent<T> implements OnInit, OnChanges {
  @HostBinding('class.mui-transfer') hostClass = true;

  @Input() itemTemplate: TemplateRef<any>;

  @Input() items: T[] = [];

  /**
   * 用于指定item的id，并根据key对selected进行赋值
   */
  @Input() key: string;

  /**
   * 用于复杂情况下，用key不能得到有效id
   */
  @Input() keyFn: Function;

  @Input() selected: any[] = [];

  @Output() selectedChange = new EventEmitter();

  @Input() fromLabel = '';

  @Input() toLabel = '';

  allItems: TransferItem<T>[] = [];

  get freeItems() {
    return this.allItems.filter((item) => !item.selected);
  }

  get selectedItems() {
    return this.allItems.filter((item) => item.selected);
  }

  get checkedFreeItems() {
    return this.freeItems.filter((item) => item.checked);
  }

  get checkedSelectedItems() {
    return this.selectedItems.filter((item) => item.checked);
  }

  get allFreeItemsChecked() {
    if (this.freeItems.length === 0) {
      return false;
    }
    return !this.freeItems.find((item) => !item.checked);
  }

  get allSelectedItemsChecked() {
    if (this.selectedItems.length === 0) {
      return false;
    }
    return !this.selectedItems.find((item) => !item.checked);
  }

  constructor(private service: TransferService) { }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges) {
    const {selected: selectedChange, items: itemsChange} = changes;
    if (itemsChange && itemsChange.currentValue) {
      this.allItems = this.items.map((item) => {
        const _item = new TransferItem(item);
        const id = this.getId(item);
        if (~this.selected.indexOf(id)) {
          _item.selected = true;
        }
        return _item;
      });
    }
    // 一旦selected或者items变化，需重新初始化selectedItems数组
    if (selectedChange && selectedChange.currentValue) {
      this.allItems.forEach((item) => {
        const id = this.getId(item.value);
        if (~this.selected.indexOf(id)) {
          item.selected = true;
        }
      });
    }
  }

  getId(item: T) {
    if (this.keyFn) {
      return this.keyFn(item);
    } else if (this.key) {
      return item[this.key];
    } else {
      return item;
    }
  }

  getContext(item) {
    return {
      $implicit: item.value,
      item: item.value,
    };
  }

  checkAll(checkedValue: boolean, items: TransferItem<T>[]) {
    items.forEach((item) => item.checked = checkedValue);
  }

  add() {
    this.service.selectItems(this.checkedFreeItems);
    this.emitChange();
  }

  remove() {
    this.service.unselectedItem(this.checkedSelectedItems);
    this.emitChange();
  }

  emitChange() {
    const selecteds = this.selectedItems.map((item) => this.getId(item.value));
    this.selectedChange.emit(selecteds);
  }

}
