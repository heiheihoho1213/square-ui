import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OverlayModule } from '@angular/cdk/overlay';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';

import { SelectComponent } from './select.component';
import { SelectOptionComponent } from './select-option.component';
import { SelectHeadComponent } from './select-head.component';

export * from './select.component';
export * from './select-option.component';
export * from './select-head.component';
export * from './select-store.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    OverlayModule,
    I18nModule,
    IconModule,
  ],
  declarations: [
    SelectComponent,
    SelectOptionComponent,
    SelectHeadComponent,
  ],
  exports: [
    SelectComponent,
    SelectOptionComponent,
  ],
})
export class SelectModule { }
