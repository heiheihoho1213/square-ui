import {
  Component,
  Input,
  HostBinding,
} from '@angular/core';

import {
  NgModel,
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
} from '@angular/forms';

@Component({
  selector: 'mui-textarea',
  template: '<textarea></textarea>',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: TextareaComponent,
    multi: true,
  }],
})
export class TextareaComponent implements ControlValueAccessor {
  @HostBinding('class.mui-textarea') hostClass = true;
  @Input() placeholder: string;
  @Input() errorMsgs = [];
  @Input() rows = 4;
  @Input() value;

  writeValue() {}

  registerOnChange() {}

  registerOnTouched() {}
}
