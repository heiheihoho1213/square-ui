import {
  Component,
  OnInit,
  Input,
  HostBinding,
} from '@angular/core';

export class Breadcrumb {
  name: string;
  routerLink: string;
  origin ? = false;
}
@Component({
  selector: 'mui-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.sass'],
})
export class BreadcrumbComponent implements OnInit {
  @HostBinding('class.mui-breadcrumb') true;

  private _breadcrumbs: Breadcrumb[];
  private _origin = {
    routerLink: '/dashboard/status',
    name: 'home',
  };

  /**
   * 设置breadcrumbs
   */
  @Input() set breadcrumbs(breadcrumbs: Breadcrumb[]) {
    this._breadcrumbs = breadcrumbs.slice();

    // 假如没有设置origin，则把默认的origin推入
    if (breadcrumbs && breadcrumbs.length > 0) {
      const first = breadcrumbs[0];
      if (!first.origin) {
        this._breadcrumbs.unshift(this._origin);
      }
    }
  }

  get breadcrumbs() {
    return this._breadcrumbs;
  }

  @Input() icon: string;
  @Input() img: string;

  constructor() { }

  ngOnInit() {
    if (!this.icon && !this.img) {
      this.icon = 'home';
    }
  }

}
