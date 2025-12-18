import { Component, OnInit } from '@angular/core';

import { Pagination } from 'manager-ui';

@Component({
  selector: 'mui-gallery-pagination',
  templateUrl: './gallery-pagination.component.html',
  styleUrls: ['./gallery-pagination.component.sass'],
})
export class GalleryPaginationComponent implements OnInit {

  pagination = new Pagination();

  constructor() {
    this.pagination = {
      page: 1,
      size: 10,
      total: 200,
    };
  }

  ngOnInit() {
  }

  paginationChange() {

  }

}
