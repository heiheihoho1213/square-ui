import { NgModule } from '@angular/core';
import {
  SelectComponent,
  InputComponent,
  InputNumberComponent,
  FormItemComponent,
  CheckboxComponent,
  CheckboxGroupComponent,
  CheckboxItemComponent,
  RadioGroupComponent,
  RadioItemComponent,
  SelectOptionComponent,
  TextareaComponent,
  MultiSelectComponent,
} from './form/index';
import { FilterPipeMock } from './filter.pipe';
import { TranslatePipeMock } from './translate.pipe';
import { TableFilterPipeMock } from './table-filter.pipe';
import { TabPaneDirective } from './tab-pane.directive';

@NgModule({
  imports: [
  ],
  declarations: [
    SelectComponent,
    InputComponent,
    InputNumberComponent,
    FormItemComponent,
    CheckboxComponent,
    CheckboxGroupComponent,
    CheckboxItemComponent,
    RadioGroupComponent,
    RadioItemComponent,
    SelectOptionComponent,
    TextareaComponent,
    MultiSelectComponent,
    FilterPipeMock,
    TranslatePipeMock,
    TableFilterPipeMock,
    TabPaneDirective,
  ],
  exports: [
    SelectComponent,
    InputComponent,
    InputNumberComponent,
    FormItemComponent,
    CheckboxComponent,
    CheckboxGroupComponent,
    CheckboxItemComponent,
    RadioGroupComponent,
    RadioItemComponent,
    SelectOptionComponent,
    TextareaComponent,
    MultiSelectComponent,
    FilterPipeMock,
    TranslatePipeMock,
    TableFilterPipeMock,
    TabPaneDirective,
  ],
})
export class MockModule {}
