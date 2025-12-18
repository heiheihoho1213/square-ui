import {
  Component,
  HostBinding,
  OnInit,
  OnChanges,
  SimpleChanges,
  Input,
} from '@angular/core';

import { TableFilterComponent } from '../table-filter/table-filter.component';

@Component({
  selector: 'mui-table-filter-select',
  templateUrl: './table-filter-select.component.html',
  styleUrls: ['./table-filter-select.component.sass'],
})
export class TableFilterSelectComponent implements OnInit, OnChanges {
  @HostBinding('class.mui-table-filter-input') true;
  @Input() data = [];
  @Input() filterKey: string;
  @Input('filter') tableFilter: TableFilterComponent;
  selectValue = '';
  options: any[];

  constructor() { }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges) {
    const {data} = changes;
    if (data && Array.isArray(data.currentValue)) {
      const optionsMap = data.currentValue
      .map((datum) => datum[this.filterKey])
      .reduce((ret, datum) => {
        // 有可能这个字段值是个数组，比如管理 > 节点 > 列表页面表格中的角色字段
        if (Array.isArray(datum)) {
          datum.forEach((d) => {
            ret[d] = true;
          });
        } else {
          ret[datum] = true;
        }
        return ret;
      }, {});
      this.options = [''].concat(Object.keys(optionsMap));
    }
  }

  onSelectChange(selectValue: string) {
    this.tableFilter.filter[this.filterKey] = selectValue;
    this.tableFilter.filterData();
  }
}
