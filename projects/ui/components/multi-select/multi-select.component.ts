import {
  Component,
  OnDestroy,
  HostBinding,
  Input,
  forwardRef,
  ElementRef,
  OnInit,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Subject, Subscription } from 'rxjs';

import { MultiSelectStoreService, MultiSelectOption } from './multi-select-store.service';

@Component({
  selector: 'mui-multi-select',
  templateUrl: './multi-select.component.html',
  styleUrls: ['./multi-select.component.sass'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MultiSelectComponent),
      multi: true,
    },
    MultiSelectStoreService,
  ],
})
export class MultiSelectComponent implements ControlValueAccessor, OnInit, OnDestroy {
  @HostBinding('class.mui-multi-select') hostClass = true;

  @Input() placeholder = '';

  /** 是否展开options */
  public optionsOpen: boolean;

  /** 是否disabled */
  private innerDisabled = false;

  @Input() set disabled(value: any) {
    this.innerDisabled = !(value === false);
  }

  get disabled() {
    return this.innerDisabled;
  }

  get optionCount() {
    return this.store.options.length;
  }

  get selectedOptions() {
    return this.store.selectedOptions;
  }

  selectSubscription: Subscription;

  /** 在options展开时，在document元素上监听的click事件回调 */
  public documentClickHandler: EventListenerOrEventListenerObject = (function (event) {
    if (!this.ef.nativeElement.contains(event.target)) {
      this.close();
      this.removeDocumentClickListener();
    }
  }).bind(this);

  constructor(
    private ef: ElementRef,
    private store: MultiSelectStoreService,
  ) {}

  private controlValueAccessorChangeFn: (value: any) => void = () => { };
  private controlValueAccessorTouchFn: () => void = () => { };

  ngOnInit() {
    this.selectSubscription = this.store.selectObservable.subscribe((options) => {
      const selectedValues = this.selectedOptions.map((option) => option.value);
      this.controlValueAccessorChangeFn(selectedValues);
    });
  }

  ngOnDestroy() {
    this.removeDocumentClickListener();
    if ( this.selectSubscription ) {
      this.selectSubscription.unsubscribe();
    }
  }

  removeDocumentClickListener() {
    document.removeEventListener('click', this.documentClickHandler);
  }

  addDocumentClickListener() {
    document.addEventListener('click', this.documentClickHandler);
  }

  onHeadClick() {
    if (this.disabled) {
      return;
    }

    this.optionsOpen = !this.optionsOpen;
    if (this.optionsOpen) {
      this.addDocumentClickListener();
    } else {
      this.removeDocumentClickListener();
    }
  }

  close() {
    this.optionsOpen = false;
  }

  writeValue(value: any) {
    if (value) {
      this.store.selectByValues(value);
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
