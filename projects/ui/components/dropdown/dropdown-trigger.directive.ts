import {
  Directive,
  Input,
  Output,
  HostBinding,
  ElementRef,
  OnInit,
  HostListener,
  EventEmitter,
} from '@angular/core';

import { DropdownComponent } from './dropdown.component';

@Directive({
  selector: '[muiDropdownTrigger]',
})
export class DropdownTriggerDirective implements OnInit {
  @HostBinding('class.mui-dropdown-trigger') hostClass;

  @Input('muiDropdownTrigger') dropdown: DropdownComponent;

  @Output() muiDropdownVisible = new EventEmitter<boolean>();

  @HostListener('mouseup') onHostClick() {
    this.show();
  }

  constructor(public elementRef: ElementRef) { }

  ngOnInit() {
    this.dropdown.setOverlayOrigin(this);
    this.dropdown.visible
    .subscribe((visible: boolean) => {
      this.hostClass = visible;
      this.muiDropdownVisible.emit(visible);
    });
  }

  show() {
    this.dropdown.show();
  }

}
