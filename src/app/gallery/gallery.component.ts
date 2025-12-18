import {
  Component,
  OnInit,
} from '@angular/core';
import { MuiTranslateService } from 'manager-ui';

@Component({
  selector: 'mui-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.sass'],
})
export class GalleryComponent implements OnInit {
  navs = [
    'icon',
    'button',
    'dropdown',
    'form',
    'table',
    'breadcrumb',
    'modal',
    'message',
    'tab',
    'tooltip',
    'progress',
    'layout',
    'input',
    'multi-select',
    'pagination',
    'select',
    'loading',
    'transfer',
  ].sort();

  langs = [
    'en_US',
    'zh_CN',
  ];

  constructor(
    public translate: MuiTranslateService,
  ) { }

  ngOnInit() {
  }

  changeLang(lang) {
    this.translate.setLocale(lang);
  }
}
