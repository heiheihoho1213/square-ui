import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';

export class MultiSelectOption {
  value: any;
  label: any;
  isSelected: boolean;
  id: string;

  constructor(value, label, isSelected?) {
    this.value = value;
    this.label = label;
    this.isSelected = isSelected;
    this.id = this.stringifyMayBeObject(value);
  }

  stringifyMayBeObject(obj: any) {
    if (typeof obj === 'object') {
      return JSON.stringify(obj);
    }
    return obj;
  }
}

@Injectable()
export class MultiSelectStoreService {
  options: MultiSelectOption[] = [];

  groupCount = 0;

  optionGroupMap: {[key: number]: MultiSelectOption[]} = {};

  selectedValues: any[] = [];

  selectSubject: Subject<any> = new Subject();

  selectObservable: Observable<any> = this.selectSubject.asObservable().pipe(
    distinctUntilChanged((previous: any[], next: any[]) => {
      return this.isArrayEquiv(previous, next);
    }),
  );

  get selectedOptions() {
    return this.options.filter((option) => option.isSelected);
  }

  constructor() { }

  addOption(option: MultiSelectOption, groupId?: number) {
    if (~this.selectedValues.indexOf(option.value)) {
      option.isSelected = true;
    }
    this.options.push(option);
    if (groupId) {
      this.optionGroupMap[groupId] = this.optionGroupMap[groupId] || [];
      this.optionGroupMap[groupId].push(option);
    }
  }

  removeOption(option: MultiSelectOption, groupId?: number) {
    const idx = this.options.indexOf(option);
    this.options.splice(idx, 1);
    if (groupId) {
      const gIdx = this.optionGroupMap[groupId].indexOf(option);
      this.optionGroupMap[groupId].splice(gIdx, 1);
    }
  }

  select(option: MultiSelectOption) {
    option.isSelected = !option.isSelected;
    this.onSelectChange();
  }

  deselect() {
    this.options.forEach((option) => option.isSelected = false);
    this.onSelectChange();
  }

  batchSelect(options: MultiSelectOption[], selectVal: boolean) {
    options.forEach((option) => option.isSelected = selectVal);
    this.onSelectChange();
  }

  selectByValues(values: any[]) {
    this.selectedValues = values;
    this.options.forEach((option) => {
      if (~this.selectedValues.indexOf(option.value)) {
        option.isSelected = true;
      }
    });
  }

  isGroupSelected(groupId: number) {
    return !this.optionGroupMap[groupId].find((option) => !option.isSelected);
  }

  selectGroup(groupId: number, selectVal: boolean) {
    this.optionGroupMap[groupId].forEach((option) => option.isSelected = selectVal);
    this.onSelectChange();
  }

  onSelectChange() {
    this.selectSubject.next(this.selectedOptions);
  }

  /**
   * 两个数组排序后是否相等
   */
  isArrayEquiv(a: any[], b: any[]) {
    const sortA = a.sort();
    const sortB = b.sort();
    if (sortA.length !== sortB.length) {
      return false;
    }
    const unequal = sortA.find((cur, i) => sortB[i] !== cur);
    return !unequal;
  }
}
