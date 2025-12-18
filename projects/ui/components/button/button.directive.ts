import {
  Directive,
  Input,
  HostBinding,
  ElementRef,
} from '@angular/core';

@Directive({
  selector: '[muiBtn]',
})
export class ButtonDirective {
  @HostBinding('class.mui-btn') true;
  @Input() set muiBtn(color: string) {
    this.color = color;
  }
  @Input() set color(color: string) {
    this.setColor(color);
  }
  @Input() set outline(outline) {
    if (outline !== false) {
      this.el.nativeElement.classList.add('mui-btn-outline');
    }
  }
  @Input() set size(size: string) {
    const classList = this.el.nativeElement.classList;
    ['sm', 'xs', 'md'].forEach((_size) => {
      if (classList.contains(`mui-btn-${_size}`)) {
        classList.remove(`mui-btn-${_size}`);
      }
    });
    this.el.nativeElement.classList.add(`mui-btn-${size}`);
  }

  constructor(private el: ElementRef) { }

  setColor(color: string) {
    const classList = this.el.nativeElement.classList;
    ['primary', 'default', 'danger', 'success', 'link'].forEach((_color) => {
      if (classList.contains(`mui-btn-${_color}`)) {
        classList.remove(`mui-btn-${_color}`);
      }
    });
    classList.add(`mui-btn-${color}`);
  }
}
