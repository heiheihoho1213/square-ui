import { Component, OnChanges, Input, SimpleChange, HostBinding } from '@angular/core';

export class SubmenuItem {
  name: string;
  url: string;
  imgSrc?: string;
}

@Component({
  selector: 'mui-submenu',
  templateUrl: './submenu.component.html',
  styleUrls: ['./submenu.component.sass'],
})
export class SubmenuComponent implements OnChanges {
  @Input()items: SubmenuItem[];
  @HostBinding('class.collapsed') collapsed = true;
  _items = [];

  constructor() { }

  ngOnChanges(changes) {
    const items: SimpleChange = changes['items'];
    if (!items || !items.currentValue) {
      return;
    }
    this._items = items.currentValue.map((item) => ({
      url: item.url,
      imgSrc: item.imgSrc || `/submenu/${item.name.toLowerCase()}.png`,
      title: item.name,
    }));
  }

  toggle() {
    this.collapsed = !this.collapsed;
  }

}
