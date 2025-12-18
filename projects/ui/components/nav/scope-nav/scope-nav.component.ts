import { Component, OnInit, HostBinding } from '@angular/core';

@Component({
  selector: 'mui-scope-nav',
  template: `
    <div class="mui-scope-nav-wrapper">
      <ng-content></ng-content>
    </div>
  `,
})
export class ScopeNavComponent implements OnInit {
  @HostBinding('class.mui-scope-nav') hostClass = true;

  constructor() { }

  ngOnInit() {
  }

}
