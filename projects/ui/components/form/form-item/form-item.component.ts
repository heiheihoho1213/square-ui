import {
  Component,
  Input,
  HostBinding,
  Host,
  ContentChild,
  Optional,
} from '@angular/core';
import { RequiredValidator } from '@angular/forms';

import { FormDirective } from '../form.directive';

@Component({
  selector: 'mui-form-item',
  templateUrl: './form-item.component.html',
})
export class FormItemComponent {
  @HostBinding('class.mui-form-item') true;

  @HostBinding('class.vertical') get verticalClass() {
    return this.align === 'vertical';
  }

  @Input() label: string;

  @Input() labelFlex: number;

  @Input() inputFlex: number;

  @Input() itemAlign: 'horizontal' | 'vertical';

  @ContentChild(RequiredValidator, { static: false }) requiredValidator: RequiredValidator;

  get required(): boolean | string {
    if (!this.requiredValidator) {
      return false;
    }
    return this.requiredValidator.required;
  }

  // flex样式会从muiFormItem指令的input逐步退化到muiForm指令的input
  get _labelFlex() {
    return this.labelFlex || (this.form && this.form.labelFlex);
  }

  get _inputFlex() {
    return this.inputFlex || ( this.form && this.form.inputFlex);
  }

  get align() {
    return this.itemAlign || (this.form && this.form.itemAlign) || 'horizontal';
  }

  get labelStyle() {
    if (this.align === 'horizontal') {
      return {
        flex: `${this._labelFlex}`,
      };
    } else {
      return {};
    }
  }

  get inputStyle() {
    if (this.align === 'horizontal') {
      return {
        flex: `${this._inputFlex}`,
      };
    } else {
      return {};
    }
  }

  constructor(@Optional() @Host() private form: FormDirective) {
  }

}
