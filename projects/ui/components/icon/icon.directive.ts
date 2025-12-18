import {
  Directive,
  OnInit,
  Input,
  ElementRef,
  HostBinding,
} from '@angular/core';

const ICON_COLORS = ['danger', 'warning', 'primary', 'default', 'success', 'white', 'grey'];

@Directive({
  selector: '[muiIcon]',
})
export class IconDirective implements OnInit {

  @HostBinding('class.mui-icon') true;
  @HostBinding('style.width') width;
  @HostBinding('style.height') height;
  @Input() set muiIcon(icon: string) {
    this.icon = icon;
  }
  @Input() set icon(icon: string) {
    this.setIcon(`#${icon}`);
  }
  @Input() set color(color: string) {
    this.setColor(color);
  }
  @Input() set size(size: string) {
    this.setDims(size);
  }
  node: SVGUseElement = document.createElementNS('http://www.w3.org/2000/svg', 'use');

  constructor(private el: ElementRef) {
    this.el.nativeElement.appendChild(this.node);
  }

  ngOnInit() {
  }

  setIcon(iconName) {
    this.node.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', iconName);
  }

  setDims(size) {
    let unit: string;
    switch (size) {
    case 'lg':
      unit = '24px';
      break;
    case 'md':
      unit = '16px';
      break;
    case 'sm':
      unit = '12px';
      break;
    case 'xs':
      unit = '10px';
      break;
    default:
      unit = size;
    }
    this.width = unit;
    this.height = unit;
  }

  setColor(color) {
    if (~ICON_COLORS.indexOf(color)) {
      ICON_COLORS.forEach((c) => {
        this.el.nativeElement.classList.remove(`mui-icon-${c}`);
      });
      this.el.nativeElement.classList.add(`mui-icon-${color}`);
    }
  }

}
