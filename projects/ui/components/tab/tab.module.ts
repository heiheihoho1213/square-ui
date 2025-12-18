import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TabComponent } from './tab.component';
import { TabPaneDirective } from './tab-pane.directive';

export * from './tab.component';
export * from './tab-pane.directive';

@NgModule({
  imports: [
    CommonModule,
  ],
  declarations: [
    TabComponent,
    TabPaneDirective,
  ],
  exports: [
    TabComponent,
    TabPaneDirective,
  ],
})
export class TabModule { }
