import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, AbstractControl } from '@angular/forms';

import { MuiTranslateService } from '../../i18n/i18n.module';
import { ValidatorBase } from './validator-base';

@Directive({
  selector: '[muiMinValue]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinValueDirective,
      multi: true,
    },
  ],
})
export class MinValueDirective extends ValidatorBase {
  private minValue: number;

  constructor(private translate: MuiTranslateService) {
    super();
  }

  @Input() set muiMinValue(value) {
    this.minValue = +value;
    this.triggerValidate();
  }

  validate(control: AbstractControl): {[validator: string]: string | boolean} {
    if (this.isNotValue(control.value) || this.isNotValue(this.minValue)) {
      return null;
    }

    const value = +control.value;
    if (this.isNotNumber(value) || this.isNotNumber(this.minValue)) {
      return null;
    }

    if (value >= this.minValue) {
      return null;
    }

    return { muiMinValue: `${this.translate.translateKey('MUI.FORM.INPUT_MIN_VALUE_ERROR')} ${this.minValue}` };
  }

  private isNotValue(value) {
    return [undefined, null].indexOf(value) > -1;
  }

  private isNotNumber(value) {
    return isNaN(value) || !isFinite(value);
  }
}
