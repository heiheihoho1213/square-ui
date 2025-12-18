import { Directive, OnInit, ElementRef } from '@angular/core';

@Directive({
  selector: '[muiRotate]',
})
export class RotateDirective implements OnInit {

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.el.nativeElement.style.animation = 'mui-loading 2s linear infinite';
  }

}
