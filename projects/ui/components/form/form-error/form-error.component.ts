import { Component, Input, HostBinding } from '@angular/core';

@Component({
  selector: 'mui-form-error',
  templateUrl: './form-error.component.html',
  styleUrls: ['./form-error.component.sass'],
})
export class FormErrorComponent {
  @HostBinding('class.mui-form-error') hostClass = true;
  @Input() validationResults: Object[];
  @Input() errorMsgs = [];
}
