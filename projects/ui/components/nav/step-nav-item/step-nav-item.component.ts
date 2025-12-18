import { Component, OnInit, HostBinding, Host, Input } from '@angular/core';

@Component({
  selector: 'mui-step-nav-item',
  template: `
    <ng-content></ng-content>
  `,
})
export class StepNavItemComponent implements OnInit {
  @HostBinding('class.mui-step-nav-item') hostClass = true;

  @HostBinding('class.active') get activeClass() {
    return this.active;
  }

  @Input() active;

  constructor() { }

  ngOnInit() {
  }

}
