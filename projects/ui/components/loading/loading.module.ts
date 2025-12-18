import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconModule } from '../icon/icon.module';
import { RotateModule } from '../rotate/rotate.module';

import { LoadingComponent } from './loading.component';

export * from './loading.component';

@NgModule({
  imports: [
    CommonModule,
    IconModule,
    RotateModule,
  ],
  declarations: [
    LoadingComponent,
  ],
  exports: [
    LoadingComponent,
  ],
})
export class LoadingModule { }
