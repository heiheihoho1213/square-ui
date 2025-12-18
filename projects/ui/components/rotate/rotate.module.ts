import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RotateDirective } from './rotate.directive';

export * from './rotate.directive';

@NgModule({
  imports: [
    CommonModule,
  ],
  declarations: [
    RotateDirective,
  ],
  exports: [
    RotateDirective,
  ],
})
export class RotateModule { }
