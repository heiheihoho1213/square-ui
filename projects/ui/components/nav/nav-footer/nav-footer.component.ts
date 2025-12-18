import { Component, OnInit, HostBinding } from '@angular/core';

@Component({
  selector: 'mui-nav-footer',
  templateUrl: './nav-footer.component.html',
})
export class NavFooterComponent implements OnInit {
  @HostBinding('class.mui-nav-footer') hostClass = true;

  constructor() { }

  ngOnInit() {
  }

}
