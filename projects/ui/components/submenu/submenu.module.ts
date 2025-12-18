import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';
import { ImageModule } from '../image/image.module';

import { SubmenuComponent } from './submenu.component';

export * from './submenu.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    I18nModule,
    ImageModule,
    IconModule,
  ],
  declarations: [
    SubmenuComponent,
  ],
  exports: [
    SubmenuComponent,
  ],
})
export class SubmenuModule { }

