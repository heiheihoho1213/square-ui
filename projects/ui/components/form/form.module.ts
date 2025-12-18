import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nModule } from '../i18n/i18n.module';
import { IconModule } from '../icon/icon.module';

/**
 * Form
 */
import { FormDirective } from './form.directive';
import { FormItemComponent } from './form-item/form-item.component';
import { FormErrorComponent } from './form-error/form-error.component';
import { FormErrorPipe } from './form-error/form-error.pipe';

/**
 * Form components
 */
import { CheckboxComponent } from './checkbox/checkbox.component';
import { CheckboxGroupComponent } from './checkbox-group/checkbox-group.component';
import { CheckboxItemComponent } from './checkbox-item/checkbox-item.component';
import { CompelValidatorDirective } from './checkbox/compel.directive';
import { InputComponent } from './input/input.component';
import { RadioGroupComponent } from './radio-group/radio-group.component';
import { RadioItemComponent } from './radio-item/radio-item.component';
import { TextareaComponent } from './textarea/textarea.component';

/**
 * Validators
 */
import { EqualDirective } from './validators/equal.directive';
import { MinValueDirective } from './validators/min-value.directive';
import { MaxValueDirective } from './validators/max-value.directive';

/**
 * Others
 */
import { ToggleVisibleDirective } from './toggle-visible.directive';

export * from './element-base';
export * from './value-accessor';
export * from './validate';
export * from './checkbox/checkbox.component';
export * from './checkbox-group/checkbox-group.component';
export * from './checkbox-item/checkbox-item.component';
export * from './checkbox/compel.directive';
export * from './form.directive';
export * from './form-error/form-error.component';
export * from './form-error/form-error.pipe';
export * from './form-item/form-item.component';
export * from './input/input.component';
export * from './radio-item/radio-item.component';
export * from './radio-group/radio-group.component';
export * from './textarea/textarea.component';
export * from './validators/equal.directive';
export * from './validators/min-value.directive';
export * from './validators/max-value.directive';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    I18nModule,
    IconModule,
  ],
  declarations: [
    FormDirective,
    FormItemComponent,
    FormErrorComponent,
    FormErrorPipe,
    CheckboxComponent,
    CheckboxGroupComponent,
    CheckboxItemComponent,
    CompelValidatorDirective,
    InputComponent,
    RadioGroupComponent,
    RadioItemComponent,
    TextareaComponent,
    EqualDirective,
    MinValueDirective,
    MaxValueDirective,
    ToggleVisibleDirective,
  ],
  exports: [
    FormDirective,
    FormItemComponent,
    FormErrorComponent,
    FormErrorPipe,
    CheckboxComponent,
    CheckboxGroupComponent,
    CheckboxItemComponent,
    CompelValidatorDirective,
    InputComponent,
    RadioGroupComponent,
    RadioItemComponent,
    TextareaComponent,
    EqualDirective,
    MinValueDirective,
    MaxValueDirective,
    ToggleVisibleDirective,
  ],
})
export class FormModule { }
