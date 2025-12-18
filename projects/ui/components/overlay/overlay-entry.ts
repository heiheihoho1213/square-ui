import {
  Input,
  OnInit,
} from '@angular/core';
import {
  CdkOverlayOrigin,
  ConnectionPositionPair,
} from '@angular/cdk/overlay';
import { BehaviorSubject } from 'rxjs';
import {
  POSITION_MAP,
} from './position-map';

export abstract class OverlayEntry {
  /**
   * entry是否显示
   */
  visible = new BehaviorSubject<boolean>(false);

  overlayOrigin: CdkOverlayOrigin;

  positions: ConnectionPositionPair[] = [];

  constructor(
  ) { }

  show() {
    this.visible.next(true);
  }

  hide() {
    this.visible.next(false);
  }

  /**
   *  * 设置entry的方向
   */
  abstract setPosition(direction: string);

  /**
   * cdk positionChange回调默认方法。
   * 寻找预定义的direction继承类设置方向方法
   */
  onPositionChange($event) {
    const pair: ConnectionPositionPair = $event.connectionPair;
    const direction = Object.keys(POSITION_MAP).find((mapKey) => {
      const mapPair = POSITION_MAP[mapKey];
      return this.isPositionEqual(pair, mapPair);
    });

    if (direction) {
      this.setPosition(direction);
    }
  }

  setOverlayOrigin(origin: CdkOverlayOrigin) {
    this.overlayOrigin = origin;
  }
  /**
   * 判断两个position是否值相等
   */
  isPositionEqual(p1: ConnectionPositionPair, p2: ConnectionPositionPair) {
    const notEqualProperty = Object.getOwnPropertyNames(p1).find((property) => {
      return p1[property] !== p2[property];
    });

    return !notEqualProperty;
  }

  toSnake(camel: string) {
    return camel.split(/(?=[A-Z])/).join('-').toLowerCase();
  }

}
