import {
  Directive,
  Input,
  ContentChildren,
  QueryList,
  ElementRef,
  AfterContentChecked,
} from '@angular/core';

import { TableHeadComponent } from './table-head/table-head.component';
import { TableRowComponent } from './table-row/table-row.component';
import { TableFilterComponent } from './table-filter/table-filter.component';

@Directive({
  selector: '[muiTableFlex]',
})
export class TableFlexDirective implements AfterContentChecked {
  @Input('muiTableFlex') flex: (number|string)[];
  @ContentChildren(TableHeadComponent) heads: QueryList<TableHeadComponent>;
  @ContentChildren(TableRowComponent) rows: QueryList<TableRowComponent>;
  @ContentChildren(TableFilterComponent) filters: QueryList<TableFilterComponent>;

  constructor(private element: ElementRef) { }

  ngAfterContentChecked() {
    this.setFlex();
  }

  setFlex() {
    if (!Array.isArray(this.flex)) {
      return;
    }
    if (this.heads) {
      this.heads.map((head: TableHeadComponent) => {
        head.setFlex(this.flex);
      });
    }
    if (this.rows) {
      this.rows.map((row: TableRowComponent) => {
        row.setFlex(this.flex);
      });
    }
    if (this.filters) {
      this.filters.map((filter: TableFilterComponent) => {
        filter.setFlex(this.flex);
      });
    }
  }

}
