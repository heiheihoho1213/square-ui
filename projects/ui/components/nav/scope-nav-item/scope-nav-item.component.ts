import {
  Component,
  OnInit,
  HostBinding,
  Input,
} from '@angular/core';

@Component({
  selector: 'mui-scope-nav-item',
  templateUrl: './scope-nav-item.component.html',
  styleUrls: ['./scope-nav-item.component.sass'],
})
export class ScopeNavItemComponent implements OnInit {
  @HostBinding('class.mui-scope-nav-item') hostClass = true;

  @Input() nav: string;
  @Input() active: boolean;
  @Input() finished: boolean;

  constructor() { }

  ngOnInit() {
  }

  getIcon() {
    if (this.active) {
      return 'play-circle';
    } else if (this.finished) {
      return 'check-circle';
    }
  }

}
