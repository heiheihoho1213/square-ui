import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-icon',
  templateUrl: './gallery-icon.component.html',
  styleUrls: ['./gallery-icon.component.sass'],
})
export class GalleryIconComponent implements OnInit {
  icons = [];
  constructor() { }

  statuses = [
    'running',
    'healthy',
    'danger',
    'warning',
    'stopped',
    'created',
    'progress',
    'expire',
  ];

  ngOnInit() {
    this.getAllIcon();
  }

  getAllIcon() {
    const iconSymbol = document.querySelector('mui-icon-symbol');
    const symbols: NodeListOf<SVGSymbolElement> = iconSymbol.querySelectorAll('symbol');
    for (let i = 0; i < symbols.length; i ++) {
      this.icons.push(symbols[i].id);
    }
  }

}
