import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ImageFallbackDirective } from './image-fallback.directive';
import { ImageDirective } from './image.directive';

export * from './image-fallback.directive';
export * from './image.directive';

@NgModule({
  imports: [
    CommonModule,
  ],
  declarations: [
    ImageFallbackDirective,
    ImageDirective,
  ],
  exports: [
    ImageFallbackDirective,
    ImageDirective,
  ],
})
export class ImageModule { }
