import {
  Component,
  Optional,
  Inject,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  HostBinding,
  forwardRef,
} from '@angular/core';
import {
  NgModel,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  NG_ASYNC_VALIDATORS,
} from '@angular/forms';

import { ElementBase } from '../element-base';

@Component({
  selector: 'mui-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.sass'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputComponent),
    multi: true,
  }],
})
export class InputComponent extends ElementBase<string> {
  @HostBinding('class.mui-input') hostClass = true;
  /** 前缀图标 */
  @Input() prefix: string;
  /** 后缀图标 */
  @Input() suffix: string;
  @Input() placeholder: string;
  @Input() type = 'text';
  @Input() errorMsgs = [];

  @Input() autocomplete: string;

  @Output() blur = new EventEmitter();

  @ViewChild(NgModel, { static: true }) model: NgModel;

  get parsedPlaceholder() {
    return this.placeholder || '';
  }

  constructor(
    @Optional() @Inject(NG_VALIDATORS) validators: Array<any>,
    @Optional() @Inject(NG_ASYNC_VALIDATORS) asyncValidators: Array<any>,
  ) {
    super(validators, asyncValidators);
  }

  onBlur(event) {
    this.blur.emit(event);
  }

}
