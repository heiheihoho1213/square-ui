import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nModule } from '../i18n/i18n.module';
import { FormModule } from '../form/form.module';
import { IconModule } from '../icon/icon.module';

import { TableHeadComponent } from './table-head/table-head.component';
import { TableRowComponent } from './table-row/table-row.component';
import { TableSelectDirective } from './table-select.directive';
import { TableContainerComponent } from './table-container/table-container.component';
import { TableFlexDirective } from './table-flex.directive';
import { TableFlexService } from './table-flex.service';
import { TableFilterPipe } from './table-filter.pipe';
import { TableFilterInputComponent } from './table-filter-input/table-filter-input.component';
import { TableFilterComponent } from './table-filter/table-filter.component';
import { TableFilterSelectComponent } from './table-filter-select/table-filter-select.component';

export * from './table-container/table-container.component';
export * from './table-head/table-head.component';
export * from './table-row/table-row.component';
export * from './table-flex.directive';
export * from './table-select.directive';
export * from './table-filter.pipe';
export * from './table-filter-input/table-filter-input.component';
export * from './table-filter/table-filter.component';
export * from './table-filter-select/table-filter-select.component';

@NgModule({
  imports: [
    CommonModule,
    I18nModule,
    FormsModule,
    FormModule,
    IconModule,
  ],
  declarations: [
    TableContainerComponent,
    TableHeadComponent,
    TableRowComponent,
    TableSelectDirective,
    TableFlexDirective,
    TableFilterPipe,
    TableFilterInputComponent,
    TableFilterComponent,
    TableFilterSelectComponent,
  ],
  providers: [
    TableFlexService,
  ],
  exports: [
    TableContainerComponent,
    TableHeadComponent,
    TableRowComponent,
    TableSelectDirective,
    TableFlexDirective,
    TableFilterPipe,
    TableFilterInputComponent,
    TableFilterComponent,
    TableFilterSelectComponent,
  ],
})
export class TableModule { }
