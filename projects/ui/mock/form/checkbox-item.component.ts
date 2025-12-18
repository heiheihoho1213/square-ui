import { Component, Input } from '@angular/core';

@Component({
  selector: 'mui-checkbox-item',
  template: '<ng-content></ng-content>',
})
export class CheckboxItemComponent {
  @Input() value: string;

  @Input() disabled: boolean;
}
