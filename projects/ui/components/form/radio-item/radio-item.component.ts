import {
  Component,
  Optional,
  Inject,
  Input,
  ViewChild,
  Host,
  HostBinding,
} from '@angular/core';

import { RadioGroupComponent } from '../radio-group/radio-group.component';

@Component({
  selector: 'mui-radio-item',
  templateUrl: './radio-item.component.html',
  styleUrls: ['./radio-item.component.sass'],
})
export class RadioItemComponent {
  @HostBinding('class.mui-radio-item') hostClass = true;

  @HostBinding('class.selected')
  get selected() {
    return this.radioValue === this.radioGroup.value;
  }

  @Input('value') radioValue: string;

  @Input('disabled') set _disabled(value: any) {
    this.disabled = !(value === false);
  }

  disabled: boolean;

  constructor(
    @Host() public radioGroup: RadioGroupComponent,
  ) {
    this.radioGroup = radioGroup;
  }

}
