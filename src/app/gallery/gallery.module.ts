import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

// import { SharedModule } from './../shared/shared.module';
import { GalleryComponent } from './gallery.component';
import { GalleryRoutingModule } from './gallery-routing.module';
import { MuiModule } from 'manager-ui';
import { GalleryTableOperationComponent } from './gallery-table-operation/gallery-table-operation.component';
import { GalleryModalContentComponent } from './gallery-modal/gallery-modal-content/gallery-modal-content.component';
import {
  GalleryHelloComponent,
  GalleryInjectComponent,
  GalleryDataComponent,
  GalleryModalComponent,
} from './gallery-modal/gallery-modal.component';
import { GalleryMessageComponent } from './gallery-message/gallery-message.component';
import { GalleryTabComponent } from './gallery-tab/gallery-tab.component';
import { GalleryTabStepComponent } from './gallery-tab/gallery-tab-step/gallery-tab-step.component';
import { GalleryTooltipComponent } from './gallery-tooltip/gallery-tooltip.component';
import { GalleryIconComponent } from './gallery-icon/gallery-icon.component';
import { GalleryButtonComponent } from './gallery-button/gallery-button.component';
import { GalleryDropdownComponent } from './gallery-dropdown/gallery-dropdown.component';
import { GalleryFormComponent } from './gallery-form/gallery-form.component';
import { GalleryBreadcrumbComponent } from './gallery-breadcrumb/gallery-breadcrumb.component';
import { GalleryTableComponent } from './gallery-table/gallery-table.component';
import { GalleryProgressComponent } from './gallery-progress/gallery-progress.component';
import {
  GalleryLayoutComponent,
  GalleryLayoutGuideComponent,
} from './gallery-layout';
import { GalleryInputComponent } from './gallery-input/gallery-input.component';
import { GalleryMultiSelectComponent } from './gallery-multi-select/gallery-multi-select.component';
import { GalleryPaginationComponent } from './gallery-pagination/gallery-pagination.component';
import { GallerySelectComponent } from './gallery-select/gallery-select.component';
import { GalleryLayoutGuide2Component } from './gallery-layout/gallery-layout-guide2/gallery-layout-guide2.component';
import { GalleryLoadingComponent } from './gallery-loading/gallery-loading.component';
import { GalleryTransferComponent } from './gallery-transfer/gallery-transfer.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MuiModule,
    GalleryRoutingModule,
    // SharedModule,
    TranslateModule,
  ],
  declarations: [
    GalleryComponent,
    GalleryTableOperationComponent,
    GalleryModalContentComponent,
    GalleryHelloComponent,
    GalleryInjectComponent,
    GalleryDataComponent,
    GalleryTabComponent,
    GalleryModalComponent,
    GalleryMessageComponent,
    GalleryTabStepComponent,
    GalleryTooltipComponent,
    GalleryIconComponent,
    GalleryButtonComponent,
    GalleryDropdownComponent,
    GalleryFormComponent,
    GalleryBreadcrumbComponent,
    GalleryTableComponent,
    GalleryProgressComponent,
    GalleryLayoutComponent,
    GalleryLayoutGuideComponent,
    GalleryInputComponent,
    GalleryMultiSelectComponent,
    GalleryPaginationComponent,
    GallerySelectComponent,
    GalleryLayoutGuide2Component,
    GalleryLoadingComponent,
    GalleryTransferComponent,
  ],
  entryComponents: [
    GalleryHelloComponent,
    GalleryInjectComponent,
    GalleryDataComponent,
    GalleryModalContentComponent,
    GalleryTabStepComponent,
  ],
})
export class GalleryModule { }
