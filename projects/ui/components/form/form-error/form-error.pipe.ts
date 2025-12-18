import { Pipe, PipeTransform } from '@angular/core';

const defaultErrorMsgs = {
  required: 'MUI.FORM.REQUIRED',
  email: 'MUI.FORM.EMAIL_INVALID_ERROR',
  minlength: 'MUI.FORM.MINLENGTH_ERROR',
  maxlength: 'MUI.FORM.MAXLENGTH_ERROR',
  muiCompel: 'MUI.FORM.CHECKBOX_COMPEL_ERROR',
};

export class ErrorResultPair {
  key: string;
  value: any;
}

@Pipe({
  name: 'muiFormError',
})
export class FormErrorPipe implements PipeTransform {

  transform(result: ErrorResultPair, customMsgs: Object = {}): any {
    const {key, value} = result;
    if (customMsgs[key]) {
      return customMsgs[key];
    } else if (typeof value === 'string') {
      return value;
    } else if (defaultErrorMsgs[key]) {
      return defaultErrorMsgs[key];
    }
    return 'MUI.FORM.VALIDATION_FAILED';
  }

}
