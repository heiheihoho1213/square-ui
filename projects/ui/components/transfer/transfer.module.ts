import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { I18nModule } from '../i18n/i18n.module';
import { ButtonModule } from '../button/button.module';
import { IconModule } from '../icon/icon.module';

import { TransferComponent } from './transfer.component';
import { TransferService } from './transfer.service';

export * from './transfer.component';
export * from './transfer.service';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    I18nModule,
    ButtonModule,
    IconModule,
  ],
  declarations: [
    TransferComponent,
  ],
  providers: [
    TransferService,
  ],
  exports: [
    TransferComponent,
  ],
})
export class TransferModule { }
