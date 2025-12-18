import { Component, OnInit, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'mui-step-nav',
  template: `<ng-content></ng-content>`,
})
export class StepNavComponent implements OnInit {
  @HostBinding('class.mui-step-nav') hostClass = true;

  @Input() hideIndex = false;

  constructor() { }

  ngOnInit() {
  }

}
