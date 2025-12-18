import { Directive, Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[muiForm]',
})
export class FormDirective {
  @HostBinding('class.mui-form') true;

  @Input() labelFlex: number;

  @Input() inputFlex: number;

  @Input() itemAlign: 'horizontal' | 'vertical';
}
