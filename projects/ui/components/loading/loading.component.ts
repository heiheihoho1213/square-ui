import { Component, OnInit, Input, HostBinding } from '@angular/core';

@Component({
  selector: 'mui-loading',
  templateUrl: './loading.component.html',
})
export class LoadingComponent implements OnInit {
  @HostBinding('class.mui-loading') hostClass = true;

  @HostBinding('class.mui-loading-active') get activeClass() {
    return this.active;
  }

  /**
   * 是否显示loading
   */
  @Input() active = false;

  constructor() { }

  ngOnInit() {
  }

}
