import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OverlayModule } from '@angular/cdk/overlay';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';

import { MultiSelectComponent } from './multi-select.component';
import { MultiSelectItemComponent } from './multi-select-item/multi-select-item.component';
import { DeselectComponent } from './deselect/deselect.component';
import { MultiSelectGroupComponent } from './multi-select-group/multi-select-group.component';

export * from './multi-select.component';
export * from './multi-select-item/multi-select-item.component';
export * from './deselect/deselect.component';
export * from './multi-select-group/multi-select-group.component';
export * from './multi-select-store.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    OverlayModule,
    I18nModule,
    IconModule,
  ],
  declarations: [
    MultiSelectComponent,
    MultiSelectItemComponent,
    DeselectComponent,
    MultiSelectGroupComponent,
  ],
  exports: [
    MultiSelectComponent,
    MultiSelectItemComponent,
    DeselectComponent,
    MultiSelectGroupComponent,
  ],
})
export class MultiSelectModule { }
