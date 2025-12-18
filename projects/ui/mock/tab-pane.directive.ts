import {
  Directive,
  Input,
} from '@angular/core';

@Directive({
  selector: '[muiTabPane]',
})
export class TabPaneDirective {
  @Input() muiTabPane: string;
}
