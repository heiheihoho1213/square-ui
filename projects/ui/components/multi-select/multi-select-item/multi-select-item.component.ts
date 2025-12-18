import {
  Component,
  OnInit,
  OnDestroy,
  HostBinding,
  Input,
  Host,
  HostListener,
  Optional,
} from '@angular/core';

import { MultiSelectStoreService, MultiSelectOption } from '../multi-select-store.service';
import { MultiSelectGroupComponent } from '../multi-select-group/multi-select-group.component';


@Component({
  selector: 'mui-multi-select-item',
  templateUrl: './multi-select-item.component.html',
})
export class MultiSelectItemComponent implements OnInit, OnDestroy {
  @HostBinding('class.mui-multi-select-item') hostClass = true;

  @Input() value: any;
  @Input() label: any;

  option: MultiSelectOption;

  @HostListener('click', ['$event']) clickHandler(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    this.store.select(this.option);
  }

  /**
   * 只有被group包裹的item才具有groupId
   */
  get groupId() {
    if (this.group) {
      return this.group.groupId;
    }
  }

  constructor(
    private store: MultiSelectStoreService,
    @Optional() private group: MultiSelectGroupComponent,
  ) {
  }

  ngOnInit() {
    this.option = new MultiSelectOption(this.value, this.label);
    this.store.addOption(this.option, this.groupId);
  }

  ngOnDestroy() {
    this.store.removeOption(this.option, this.groupId);
  }
}

