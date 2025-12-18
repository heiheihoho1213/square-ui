import { Component, OnInit, OnDestroy, HostBinding, Input, ElementRef, forwardRef, HostListener, TemplateRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Subject } from 'rxjs';

import { SelectStoreService, SelectOption } from './select-store.service';
import { OverlayEntry } from '../overlay/index';


@Component({
  selector: 'mui-select',
  templateUrl: './select.component.html',
  providers: [
    SelectStoreService,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent extends OverlayEntry implements ControlValueAccessor, OnInit, OnDestroy {
  @HostBinding('class.mui-select') true;
  @HostBinding('attr.disabled') get disabledClass() {
    return this.disabled;
  }
  @HostBinding('attr.tabindex') get tabIndex() {
    return this.disabled ? null : 0;
  }
  @HostBinding('class.focus') focusClass = false;

  @Input() placeholder = '';

  // 展开方向
  @Input() direction: 'top' | 'bottom' = 'bottom';

  @Input() template: TemplateRef<{$implicit: SelectOption, option: SelectOption}>;

  // 是否disabled
  private _disabled = false;

  @Input() set disabled(value: boolean) {
    this._disabled = value !== false;
  }

  get disabled() {
    return this._disabled;
  }

  // 出现搜索框
  private _searchEnabled: boolean | 'wildcard' = false;

  @Input() set searchEnabled(value: boolean | 'wildcard') {
    if (value === false || value === 'wildcard') {
      this._searchEnabled = value;
    } else {
      this._searchEnabled = true;
    }
  }

  get searchEnabled() {
    return this._searchEnabled;
  }

  // 当前选中value
  value;

  // 当前选中label
  label;

  backdropClickSubject = new Subject<MouseEvent>();

  get hostWidth() {
    return this.elementRef.nativeElement.offsetWidth;
  }

  get optionCount() {
    return this.store.visibleOptions.length;
  }

  private controlValueAccessorChangeFn: (value: any) => void = () => { };
  private controlValueAccessorTouchFn: () => void = () => { };

  @HostListener('focus') onFocus() {
    if (!this.visible.value) {
      this.show();
    }
  }

  constructor(
    private store: SelectStoreService,
    public elementRef: ElementRef,
  ) {
    super();
    this.setOverlayOrigin(this);
  }

  ngOnInit() {
    this.store.selectedObservable.subscribe(({value, label}) => {
      this.label = label;
      if (value !== this.value) {
        this.value = value;
        this.controlValueAccessorChangeFn(value);
      }
    });
    if (this.searchEnabled === 'wildcard') {
      this.store.addWildcardOption();
    }
  }

  ngOnDestroy() {
    this.backdropClickSubject.complete();
    this.store.destroy();
  }

  backdropClick(event) {
    this.backdropClickSubject.next(event);
    this.closeOptions();
  }

  closeOptions() {
    this.hide();
    this.focusClass = false;
  }

  show() {
    if (!this.disabled) {
      super.show();
      this.focusClass = true;
    }
  }

  setPosition() {}

  writeValue(value: any) {
    // https://github.com/angular/angular/issues/14988
    if (value !== null && value !== undefined) {
      this.value = value;
      this.store.initialSelect(value);
    }
  }

  registerOnChange(fn: (value: any) => void) {
    this.controlValueAccessorChangeFn = fn;
  }

  registerOnTouched(fn: () => void) {
    this.controlValueAccessorTouchFn = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

}
