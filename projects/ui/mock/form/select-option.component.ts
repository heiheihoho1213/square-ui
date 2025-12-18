import { Component, Input } from '@angular/core';

@Component({
  selector: 'mui-select-option',
  template: '<select></select>',
})
export class SelectOptionComponent {
  @Input() value: any;

  @Input() label: any;
}
