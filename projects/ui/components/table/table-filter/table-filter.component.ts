import {
  Component,
  HostBinding,
  Input,
  Output,
  EventEmitter,
  ElementRef,
} from '@angular/core';

import { TableFlexService } from '../table-flex.service';

@Component({
  selector: 'mui-table-filter',
  templateUrl: './table-filter.component.html',
  styleUrls: ['./table-filter.component.sass'],
  exportAs: 'muiTableFilter',
})
export class TableFilterComponent {
  @HostBinding('class.mui-table-filter') true;
  // 标记数据是否需要被过滤的字段
  @Input() markerKey = 'filtered';
  @Input() data: any[];
  @Output() dataChange = new EventEmitter();

  filter = {};

  constructor(
    private element: ElementRef,
    private tableFlex: TableFlexService,
  ) { }

  // 为单个数据设置过滤值
  filterDatum(datum, status: boolean) {
    datum[this.markerKey] = status;
  }

  filterData() {
    const filteredData = this.data
    // 重置标记
    .map((datum) => {
      this.filterDatum(datum, false);
      return datum;
    })
    .map((datum) => {
      Object.keys(this.filter)
      .forEach((key) => {
        // 如果已经被标记为过滤，就不再检测
        if (datum[this.markerKey]) {
          return;
        }
        const filteredValue = this.filter[key];
        // datumValue一般情况下是字符串，
        // 也有可能是数组，参考管理 > 节点 > 列表页面表格中的角色字段
        const datumValue = datum[key];
        // 一般情况下 filteredValue为空字符串，指不设过滤条件
        if (filteredValue === '') {
          this.filterDatum(datum, false);
          return;
        }
        if (!datumValue) {
          this.filterDatum(datum, true);
          return;
        }
        this.filterDatum(datum, !~datumValue.indexOf(filteredValue));
      });
      return datum;
    });
    this.dataChange.emit(filteredData);
  }

  setFlex(flex) {
    this.tableFlex.setFlex(this.element.nativeElement, flex);
  }

}
