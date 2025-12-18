import { Component, Input } from '@angular/core';

@Component({
  selector: 'mui-radio-item',
  template: '<ng-content></ng-content>',
})
export class RadioItemComponent {
  @Input() value: string;

  @Input() disabled: boolean;
}
