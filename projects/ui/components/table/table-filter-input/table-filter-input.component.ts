import {
  Component,
  HostBinding,
  OnInit,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';

import { TableFilterComponent } from '../table-filter/table-filter.component';

@Component({
  selector: 'mui-table-filter-input',
  templateUrl: './table-filter-input.component.html',
  styleUrls: ['./table-filter-input.component.sass'],
})
export class TableFilterInputComponent implements OnInit {
  @HostBinding('class.mui-table-filter-input') true;
  // 判断数据是否需要被过滤的字段
  @Input() filterKey: string;
  @Input() placeholder = '';
  @Input('filter') tableFilter: TableFilterComponent;
  inputValue = '';

  constructor() { }

  ngOnInit() {
  }

  onInputChange(inputValue: string) {
    this.tableFilter.filter[this.filterKey] = inputValue;
    this.tableFilter.filterData();
  }

}
