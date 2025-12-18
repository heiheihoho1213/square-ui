import { Directive, Input } from '@angular/core';
import {
  NG_VALIDATORS,
  AbstractControl,
} from '@angular/forms';
import { ValidatorBase } from './validator-base';
import { MuiTranslateService } from '../../i18n/i18n.module';


@Directive({
  selector: '[muiEqual], [muiEqualPassword]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: EqualDirective,
      multi: true,
    },
  ],
})
export class EqualDirective extends ValidatorBase {
  @Input() set muiEqual(value) {
    this.equalTo = value;
    this.triggerValidate();
  }

  @Input() set muiEqualPassword(value) {
    this.equalTo = value;
    this.triggerValidate();
    this.errorMsg = 'MUI.FORM.EQUAL_PASSWORD_ERROR';
  }

  equalTo: any;
  errorMsg = 'MUI.FORM.EQUAL_ERROR';

  constructor(private translate: MuiTranslateService) {
    super();
  }

  validate(control: AbstractControl):  {[validator: string]: string | boolean} {
    if (control.value === this.equalTo) {
      return null;
    }

    return { tuiEqual: this.translate.translateKey(this.errorMsg) };
  }
}
