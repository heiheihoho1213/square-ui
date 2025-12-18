import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconModule } from '../icon/icon.module';

import { ScopeNavComponent } from './scope-nav/scope-nav.component';
import { ScopeNavItemComponent } from './scope-nav-item/scope-nav-item.component';
import { StepNavComponent } from './step-nav/step-nav.component';
import { StepNavItemComponent } from './step-nav-item/step-nav-item.component';
import { NavFooterComponent } from './nav-footer/nav-footer.component';

export * from './scope-nav/scope-nav.component';
export * from './scope-nav-item/scope-nav-item.component';
export * from './step-nav/step-nav.component';
export * from './step-nav-item/step-nav-item.component';
export * from './nav-footer/nav-footer.component';

@NgModule({
  imports: [
    CommonModule,
    IconModule,
  ],
  declarations: [
    ScopeNavComponent,
    ScopeNavItemComponent,
    StepNavComponent,
    StepNavItemComponent,
    ScopeNavComponent,
    NavFooterComponent,
  ],
  exports: [
    ScopeNavComponent,
    ScopeNavItemComponent,
    StepNavComponent,
    StepNavItemComponent,
    NavFooterComponent,
  ],
})
export class NavModule { }
