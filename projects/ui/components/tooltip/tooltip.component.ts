import {
  Input,
  Component,
  OnInit,
  ChangeDetectorRef,
  EventEmitter,
  ElementRef,
  ViewChild,
} from '@angular/core';
import {
  ConnectionPositionPair,
} from '@angular/cdk/overlay';
import { BehaviorSubject } from 'rxjs';
import {
  DEFAULT_POPOVER_POSITIONS,
  POSITION_MAP,
  OverlayEntry,
  Direction,
} from '../overlay/index';

@Component({
  selector: 'mui-tooltip',
  templateUrl: './tooltip.component.html',
})
export class TooltipComponent extends OverlayEntry implements OnInit {
  @Input() direction: Direction = 'top';

  @Input() width: number;

  @Input() maxWidth: number;

  @Input() minWidth: number;

  // max height
  @Input() height: number;

  @ViewChild('contentWrapper', { static: false }) content: ElementRef;

  visible = new BehaviorSubject(false);

  classMap = {};

  contentStyle = {};

  positions: ConnectionPositionPair[] = [];

  constructor(private cdr: ChangeDetectorRef) {
    super();
  }

  ngOnInit() {
    const directions = ['left', 'right', 'top', 'bottom', 'topLeft', 'bottomRight', 'topRight', 'bottomLeft'];
    const dIdx = directions.indexOf(this.direction);
    const oppositeDirection = dIdx % 2 ? directions[dIdx - 1] : directions[dIdx + 1];
    this.positions = [
      POSITION_MAP[this.direction],
      POSITION_MAP[oppositeDirection],
    ];
    this.setPosition(this.direction);
    this.setContentStyle();
  }

  show() {
    this.visible.next(true);
  }

  hide() {
    this.visible.next(false);
  }

  setPosition(direction) {
    this.classMap = {
      [`mui-tooltip-${direction}`]: true,
    };
  }

  setContentStyle() {
    this.contentStyle = {};
    if (this.height) {
      this.contentStyle = {
        'max-height': `${this.height}px`,
        overflow: 'auto',
      };
    }

    if (this.width || this.maxWidth) {
      if (this.width) {
        this.contentStyle['width'] = `${this.width}px`;
      }

      if (this.maxWidth) {
        this.contentStyle['max-width'] = `${this.maxWidth}px`;
      }
    } else {
      this.contentStyle['white-space'] = 'nowrap';
    }

    if (this.minWidth) {
      this.contentStyle['min-width'] = `${this.minWidth}px`;
    }

  }
}
