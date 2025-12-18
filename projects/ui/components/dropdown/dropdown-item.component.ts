import {
  Component,
  HostBinding,
  HostListener,
} from '@angular/core';
import { DropdownComponent } from './dropdown.component';

@Component({
  selector: 'mui-dropdown-item',
  template: '<ng-content></ng-content>',
})
export class DropdownItemComponent {
  @HostBinding('class.mui-dropdown-item') hostClass = true;

  constructor(private dropdown: DropdownComponent) {}
}
