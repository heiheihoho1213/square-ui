import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IconModule } from '../icon/icon.module';
import { ImageModule } from '../image/image.module';

import { BreadcrumbComponent } from './breadcrumb.component';

export * from './breadcrumb.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    IconModule,
    ImageModule,
  ],
  declarations: [
    BreadcrumbComponent,
  ],
  exports: [
    BreadcrumbComponent,
  ],
})
export class BreadcrumbModule { }
