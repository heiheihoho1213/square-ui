import {
  Directive,
  Input,
  AfterContentChecked,
  ElementRef,
} from '@angular/core';

import { TableHeadComponent } from './table-head/table-head.component';
import { TableRowComponent } from './table-row/table-row.component';

@Directive({
  selector: '[muiTableSelect]',
})
export class TableSelectDirective implements AfterContentChecked {
  @Input() set muiTableSelect(selectable: boolean) {
    this.selectable = selectable !== false;
  }
  @Input() set muiTableSelectDisabled(disabled: boolean) {
    this.disabled = disabled !== false;
  }

  selectable = true;
  disabled = false;

  constructor(private element: ElementRef) { }

  ngAfterContentChecked() {
    this.setSelectState();
  }

  setSelectState() {
    const selectEle = this.element.nativeElement.querySelector('.mui-table-select-column');
    if (this.selectable) {
      const inputEle = selectEle.querySelector('input');
      selectEle.style.display = 'flex';
      if (this.disabled) {
        inputEle.disabled = true;
      } else {
        inputEle.disabled = false;
      }
    } else {
      selectEle.style.display = 'none';
    }
  }
}
