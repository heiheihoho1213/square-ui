import {
  Component,
  OnInit,
  Input,
} from '@angular/core';
import { ConnectionPositionPair } from '@angular/cdk/overlay';
import {
  OverlayEntry,
  Direction,
  composePositionSet,
} from '../overlay/index';

@Component({
  selector: 'mui-dropdown',
  templateUrl: './dropdown.component.html',
})
export class DropdownComponent extends OverlayEntry implements OnInit {
  @Input() direction: Direction = 'bottomLeft';

  @Input() size = 'md';

  @Input() clickHide = true;

  @Input() customClass: string;

  classMap = {};

  // 目前只支持两个direction, 如果遇到超出viewport的情况，可以添加新的direction
  positions: ConnectionPositionPair[] = [];

  get width(): number {
    switch (this.size) {
      case 'sm':
        return 5;
      case 'md':
        return 10;
      case 'lg':
        return 15;
    }
  }

  constructor() {
    super();
  }

  ngOnInit() {
    this.positions = composePositionSet(this.direction);
  }

  clickDropdown($event) {
    $event.stopPropagation();
    if (this.clickHide) {
      this.hide();
    }
  }

  setPosition(direction) { }

}
