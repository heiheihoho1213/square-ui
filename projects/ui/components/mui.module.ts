/**
 * https://github.com/dherges/ng-packagr/issues/195
 * Not support barrel import/export.
 */
import { NgModule } from '@angular/core';

import { BreadcrumbModule } from './breadcrumb/breadcrumb.module';
import { ButtonModule } from './button/button.module';
import { DropdownModule } from './dropdown/dropdown.module';
import { FileDialogModule } from './file-dialog/file-dialog.module';
import { FormModule } from './form/form.module';
import { IconModule } from './icon/icon.module';
import { ImageModule } from './image/image.module';
import { LoadingModule } from './loading/loading.module';
import { MaskModule } from './mask/mask.module';
import { MessageModule } from './message/message.module';
import { ModalModule } from './modal/modal.module';
import { MultiSelectModule } from './multi-select/multi-select.module';
import { NavModule } from './nav/nav.module';
import { PaginationModule } from './pagination/pagination.module';
import { ProgressModule } from './progress/progress.module';
import { RotateModule } from './rotate/rotate.module';
import { SearchModule } from './search/search.module';
import { SelectModule } from './select/select.module';
import { SubmenuModule } from './submenu/submenu.module';
import { TabModule } from './tab/tab.module';
import { TableModule } from './table/table.module';
import { TooltipModule } from './tooltip/tooltip.module';
import { TransferModule } from './transfer/transfer.module';

const moduleList = [
  BreadcrumbModule,
  ButtonModule,
  DropdownModule,
  FileDialogModule,
  FormModule,
  IconModule,
  ImageModule,
  LoadingModule,
  MaskModule,
  MessageModule,
  ModalModule,
  MultiSelectModule,
  NavModule,
  PaginationModule,
  ProgressModule,
  RotateModule,
  SearchModule,
  SelectModule,
  SubmenuModule,
  TabModule,
  TableModule,
  TooltipModule,
  TransferModule,
];

@NgModule({
  imports: [
    ...moduleList,
  ],
  exports: [
    ...moduleList,
  ],
})
export class MuiModule { }
