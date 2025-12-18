import { Component, OnInit, Input, HostBinding } from '@angular/core';

import { MultiSelectStoreService } from '../multi-select-store.service';

@Component({
  selector: 'mui-multi-select-group',
  templateUrl: './multi-select-group.component.html',
  styleUrls: ['./multi-select-group.component.sass'],
})
export class MultiSelectGroupComponent implements OnInit {
  @HostBinding('class.mui-multi-select-group') hostClass = true;

  @Input() label: string;

  groupId: number;

  open = false;

  get isSelected() {
    return this.store.isGroupSelected(this.groupId);
  }

  constructor(private store: MultiSelectStoreService) {
    this.groupId = ++this.store.groupCount;
  }

  ngOnInit() {
  }

  toggle() {
    this.open = !this.open;
  }

  select(selectVal) {
    this.store.selectGroup(this.groupId, selectVal);
  }

  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }

}
