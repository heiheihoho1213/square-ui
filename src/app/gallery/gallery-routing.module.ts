import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { GalleryComponent } from './gallery.component';
import { GalleryTabComponent } from './gallery-tab/gallery-tab.component';
import { GalleryTableComponent } from './gallery-table/gallery-table.component';
import { GalleryFormComponent } from './gallery-form/gallery-form.component';
import { GalleryDropdownComponent } from './gallery-dropdown/gallery-dropdown.component';
import { GalleryBreadcrumbComponent } from './gallery-breadcrumb/gallery-breadcrumb.component';
import { GalleryButtonComponent } from './gallery-button/gallery-button.component';
import { GalleryIconComponent } from './gallery-icon/gallery-icon.component';
import { GalleryTooltipComponent } from './gallery-tooltip/gallery-tooltip.component';
import { GalleryModalComponent } from './gallery-modal/gallery-modal.component';
import { GalleryProgressComponent } from './gallery-progress/gallery-progress.component';
import {
  GalleryLayoutComponent,
  GalleryLayoutGuideComponent,
  GalleryLayoutGuide2Component,
} from './gallery-layout';
import { GalleryInputComponent } from './gallery-input/gallery-input.component';
import { GalleryMessageComponent } from './gallery-message/gallery-message.component';
import { GalleryMultiSelectComponent } from './gallery-multi-select/gallery-multi-select.component';
import { GalleryPaginationComponent } from './gallery-pagination/gallery-pagination.component';
import { GallerySelectComponent } from './gallery-select/gallery-select.component';
import { GalleryLoadingComponent } from './gallery-loading/gallery-loading.component';
import { GalleryTransferComponent } from './gallery-transfer/gallery-transfer.component';

const layoutRoutes: Routes = [
  {
    path: 'gallery/layout',
    children: [
      {
        path: 'guide1',
        component: GalleryLayoutGuideComponent,
      },
      {
        path: 'guide2',
        component: GalleryLayoutGuide2Component,
      },
    ],
  },
];

const routes: Routes = [
  {
    path: 'gallery',
    component: GalleryComponent,
    children: [
      {
        path: 'icon',
        component: GalleryIconComponent,
      },
      {
        path: 'button',
        component: GalleryButtonComponent,
      },
      {
        path: 'breadcrumb',
        component: GalleryBreadcrumbComponent,
      },
      {
        path: 'dropdown',
        component: GalleryDropdownComponent,
      },
      {
        path: 'form',
        component: GalleryFormComponent,
      },
      {
        path: 'table',
        component: GalleryTableComponent,
      },
      {
        path: 'tab',
        component: GalleryTabComponent,
      },
      {
        path: 'tooltip',
        component: GalleryTooltipComponent,
      },
      {
        path: 'modal',
        component: GalleryModalComponent,
      },
      {
        path: 'message',
        component: GalleryMessageComponent,
      },
      {
        path: 'progress',
        component: GalleryProgressComponent,
      },
      {
        path: 'layout',
        component: GalleryLayoutComponent,
      },
      {
        path: 'input',
        component: GalleryInputComponent,
      },
      {
        path: 'multi-select',
        component: GalleryMultiSelectComponent,
      },
      {
        path: 'pagination',
        component: GalleryPaginationComponent,
      },
      {
        path: 'select',
        component: GallerySelectComponent,
      },
      {
        path: 'loading',
        component: GalleryLoadingComponent,
      },
      {
        path: 'transfer',
        component: GalleryTransferComponent,
      },
    ],
  },
  ...layoutRoutes,
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
  ],
  exports: [
    RouterModule,
  ],
})
export class GalleryRoutingModule { }
