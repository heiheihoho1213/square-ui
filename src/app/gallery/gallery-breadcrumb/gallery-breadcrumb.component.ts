import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-breadcrumb',
  templateUrl: './gallery-breadcrumb.component.html',
})
export class GalleryBreadcrumbComponent implements OnInit {

  galleryCatalog = [
    {
      name: 'gallery',
      routerLink: '/gallery',
    },
    {
      name: 'last',
      routerLink: '',
    },
  ];

  constructor() { }

  ngOnInit() {
  }

}
