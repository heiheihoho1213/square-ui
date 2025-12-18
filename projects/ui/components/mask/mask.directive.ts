import {
  Directive,
  ElementRef,
  Input,
} from '@angular/core';

@Directive({
  selector: '[muiMask]',
})
export class MaskDirective {
  @Input() set muiMask(showMask) {
    if (showMask) {
      this.show();
    } else {
      this.hide();
    }
  }

  mask: Element;

  constructor(private elementRef: ElementRef) {
    const hostPosition = this.elementRef.nativeElement.style.position;
    if (hostPosition !== 'absolute' || hostPosition !== 'relative') {
      this.elementRef.nativeElement.style.position = 'relative';
    }
  }

  show() {
    if (!this.mask) {
      this.mask = document.createElement('div');
      this.mask.classList.add('mui-mask');
    }

    this.elementRef.nativeElement.appendChild(this.mask);
  }

  hide() {
    if (this.mask) {
      this.elementRef.nativeElement.removeChild(this.mask);
    }
  }
}
