import { Directive, Input, OnChanges, ElementRef } from '@angular/core';

import { join } from '../join';

@Directive({
  selector: '[muiImg]',
})
export class ImageDirective implements OnChanges {
  @Input() muiImg: string;
  @Input() muiImgPrefix: string;

  constructor(private el: ElementRef) {
    this.muiImgPrefix = this.muiImgPrefix || '/assets';
  }

  makeImgSrc() {
    return join(this.muiImgPrefix, this.muiImg);
  }

  ngOnChanges() {
    if (this.muiImg) {
      this.el.nativeElement.src = this.makeImgSrc();
    }
  }
}
