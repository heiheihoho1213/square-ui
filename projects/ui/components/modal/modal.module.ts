import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';
import { ButtonModule } from '../button/button.module';

import { ModalComponent } from './modal.component';
import { ModalConfirmComponent } from './modal-confirm/modal-confirm.component';
import { ModalInfoComponent } from './modal-info/modal-info.component';
import { MuiModalService } from './modal.service';
import { ModalConfirmFooterComponent } from './modal-confirm-footer/modal-confirm-footer.component';

export * from './modal.component';
export * from './modal-confirm/modal-confirm.component';
export * from './modal-info/modal-info.component';
export * from './modal-confirm-footer/modal-confirm-footer.component';
export * from './modal-ref';
export * from './modal-token';
export * from './modal.service';
export * from './modal.model';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    I18nModule,
    IconModule,
    ButtonModule,
  ],
  declarations: [
    ModalComponent,
    ModalConfirmComponent,
    ModalInfoComponent,
    ModalConfirmFooterComponent,
  ],
  providers: [
    MuiModalService,
  ],
  entryComponents: [
    ModalComponent,
    ModalConfirmComponent,
    ModalInfoComponent,
  ],
  exports: [
    ModalConfirmFooterComponent,
  ],
})
export class ModalModule { }
