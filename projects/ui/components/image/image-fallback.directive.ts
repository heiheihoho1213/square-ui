import {
  Directive,
  Input,
  HostBinding,
  HostListener,
} from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Directive({
  selector: '[muiImgFallback]',
})
export class ImageFallbackDirective {
  @Input() muiImgFallback: string;
  @Input() @HostBinding() src: SafeUrl | string;

  @HostListener('error') onLoadError() {
    const fallbackSrc = this.muiImgFallback || 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs%3D';
    this.src = this.sanitizer.bypassSecurityTrustUrl(fallbackSrc);
  }

  constructor(
    private sanitizer: DomSanitizer,
  ) { }
}
