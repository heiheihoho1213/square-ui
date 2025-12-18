import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';

export class SelectOption {
  value: any;
  label: string;
  selected?: boolean;
  // 用于搜索过滤  隐藏的状态
  hidden?: boolean;
  // 用于键盘上下操作  当前停留的状态
  hover?: boolean;

  constructor(value = '', label = '') {
    this.value = value;
    this.label = label;
  }
}

@Injectable()
export class SelectStoreService {

  private selectedSubject = new Subject<SelectOption>();

  selectedObservable: Observable<SelectOption> = this.selectedSubject.pipe(
    distinctUntilChanged<SelectOption>((a, b) => {
      return a.value === b.value && a.label === b.label;
    }),
  );

  options: SelectOption[] = [];

  wildcardOption: SelectOption;

  initialSelectVal: any;

  searchVal: string;

  get visibleOptions() {
    return this.options.filter((o) => !o.hidden);
  }

  constructor() { }

  addWildcardOption() {
    this.wildcardOption = new SelectOption();
  }

  addOption(option: SelectOption) {
    this.options.push(option);
    if (option.value === this.initialSelectVal) {
      option.selected = true;
      this.selectedSubject.next(option);
    }
  }

  removeOption(option: SelectOption) {
    const idx = this.options.indexOf(option);
    this.options.splice(idx, 1);
  }

  select(option: SelectOption) {
    this.options.forEach((o) => {
      o.selected = false;
    });
    option.selected = true;
    this.cancelHover();
    const {label, value} = option;
    this.selectedSubject.next({label, value});
  }

  selectByDefault(searchVal?: string) {
    const hover = this.options.find((o) => o.hover);
    if (hover) {
      this.select(hover);
    } else if (this.wildcardOption) {
      this.wildcardOption.value = searchVal;
      this.wildcardOption.label = searchVal;
      this.select(this.wildcardOption);
    }
  }

  deselectAll() {
    this.options.forEach((o) => o.selected = false);
    this.cancelHover();
    this.selectedSubject.next(new SelectOption());
  }

  initialSelect(value?) {
    if (value !== null && value !== undefined) {
      this.initialSelectVal = value;
    }
    const option = this.options.find((o) => o.value === this.initialSelectVal);
    if (option && !option.selected) {
      this.select(option);
    } else if (this.wildcardOption) {
      this.wildcardOption.value = this.initialSelectVal;
      this.wildcardOption.label = this.initialSelectVal;
      this.select(this.wildcardOption);
    }
  }

  filter(searchVal: string) {
    this.options.forEach((o) => {
      o.hidden = !this.stringMatch(o.label, searchVal);
    });
    this.cancelHover();
  }

  stringMatch(str: string, match: string) {
    str = str || '';
    if (!match || match.length === 0) {
      return true;
    } else if (str.length < match.length) {
      return false;
    }
    let pivot = 0;
    const strArr = str.split('');
    for (let i = 0; i < strArr.length; i ++) {
      const char = strArr[i];
      if (char === match[pivot]) {
        if (++ pivot === match.length) {
          return true;
        }
      }
    }
    return false;
  }

  cancelHover() {
    this.options.forEach((o) => o.hover = false);
  }

  hover(direction: 'up' | 'down') {
    if (this.visibleOptions.length === 0) {
      return;
    }
    /**
     * 上一个hover状态的option逻辑(按优先级)：
     *   1. 当前处在hover状态
     *   2. 选中状态并且并未被过滤掉
     *   3. 第一个option
     */
    const lastHover = this.visibleOptions.find((o) => o.hover) ||
      this.visibleOptions.find((o) => o.selected) ||
      this.visibleOptions[0];
    let idx = this.visibleOptions.indexOf(lastHover);
    if (direction === 'up') {
      idx = idx - 1;
      idx = idx < 0 ? idx + this.visibleOptions.length : idx;
    } else {
      idx = idx + 1;
      idx = idx >= this.visibleOptions.length ? 0 : idx;
    }
    lastHover.hover = false;
    this.visibleOptions[idx].hover = true;
  }

  destroy() {
    this.selectedSubject.complete();
  }

}
