import {
  Component,
  HostListener,
  Host,
  HostBinding,
} from '@angular/core';

import { MultiSelectStoreService } from '../multi-select-store.service';

@Component({
  selector: 'mui-deselect',
  templateUrl: './deselect.component.html',
  styleUrls: ['./deselect.component.sass'],
})
export class DeselectComponent {

  @HostBinding('class.active') get active() {
    return this.store.selectedOptions.length > 0;
  }

  @HostListener('click', ['$event']) clickHandler(event: Event) {
    if (this.active) {
      this.store.deselect();
    }
  }

  get selectOptionCount() {
    return this.store.selectedOptions.length;
  }

  constructor(
    private store: MultiSelectStoreService,
  ) {
  }

}
