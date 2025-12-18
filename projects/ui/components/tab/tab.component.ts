import {
  Component,
  OnChanges,
  AfterContentInit,
  SimpleChanges,
  HostBinding,
  Input,
  Output,
  EventEmitter,
  ContentChildren,
  QueryList,
  AfterContentChecked,
} from '@angular/core';

import { TabPaneDirective } from './tab-pane.directive';
import { TabPane } from './tab-pane.model';

@Component({
  selector: 'mui-tab',
  templateUrl: './tab.component.html',
})
export class TabComponent implements AfterContentInit, OnChanges {
  @HostBinding('class.mui-tab') hostClass = true;
  @HostBinding('class.mui-tab-card') _isTabCard = true;
  @HostBinding('class.mui-tab-line') _isTabLine = false;
  @HostBinding('class.mui-tab-disable') _disableSelect = false;
  @Input() selectedIndex = 0;
  @Output() selectedIndexChange = new EventEmitter();
  // 确定tab类型: line | card
  @Input() set type(type: string) {
    this._isTabLine = type === 'line';
    this._isTabCard = type !== 'line';
  }
  // 取消点击更改tab事件
  @Input() set disableSelect(value: any) {
    this._disableSelect = !(value === false);
  }

  @ContentChildren(TabPaneDirective) panes: QueryList<TabPaneDirective>;
  constructor() { }

  ngAfterContentInit() {
    // 保证首次调用， panes已经初始化
    setTimeout(() => {
      this.selectPane(this.selectedIndex);
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.selectedIndex && !changes.selectedIndex.firstChange) {
      this.selectPane(changes.selectedIndex.currentValue);
    }
  }

  selectPane(index: number) {
    this.panes.forEach((pane, i) => {
      pane.hide();
      if (i === index) {
        pane.show();
      }
    });
    this.selectedIndex = index;
  }

  changeSelectedIndex(index: number) {
    if (this._disableSelect) {
      return;
    }
    this.selectPane(index);
    this.selectedIndexChange.emit(index);
  }
}
