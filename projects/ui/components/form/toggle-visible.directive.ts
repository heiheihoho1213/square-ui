import {
  Directive,
  Host,
  Input,
  ElementRef,
  AfterViewChecked,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef,
} from '@angular/core';

import { InputComponent } from './input/input.component';

@Directive({
  selector: '[muiToggleVisible]',
})
export class ToggleVisibleDirective implements AfterViewInit, OnDestroy {
  visible;
  toggleIcon: SVGElement;
  toggleHandler: () => void;

  constructor(
    @Host() private input: InputComponent,
    private elementRef: ElementRef,
    private cdr: ChangeDetectorRef,
  ) {
    this.input.suffix = 'eye-open';
  }

  ngAfterViewInit() {
    const icons = this.elementRef.nativeElement.querySelectorAll('.mui-input-addon');
    this.toggleHandler = () => {
      this.visible = !this.visible;
      this.setInputVisible();
    };

    if (icons && icons.length > 0) {
      this.toggleIcon = icons[icons.length - 1];
      this.toggleIcon.style.cursor = 'pointer';
      this.toggleIcon.addEventListener('click', this.toggleHandler);
    }

    this.cdr.detach();
    this.visible = (this.input.type !== 'password');
    this.setInputVisible();
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    this.cdr.reattach();
  }

  ngOnDestroy() {
    if (this.toggleIcon && this.toggleHandler) {
      this.toggleIcon.removeEventListener('click', this.toggleHandler);
    }
  }

  setInputVisible() {
    if (this.visible) {
      this.input.type = 'text';
      this.input.suffix = 'eye-open';
    } else {
      this.input.type = 'password';
      this.input.suffix = 'eye-close';
    }
  }

}
