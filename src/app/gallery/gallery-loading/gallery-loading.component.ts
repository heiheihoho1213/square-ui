import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-loading',
  templateUrl: './gallery-loading.component.html',
  styleUrls: ['./gallery-loading.component.sass']
})
export class GalleryLoadingComponent implements OnInit {
  loading = false;

  constructor() { }

  ngOnInit() {
  }

  toggle() {
    this.loading = !this.loading;
  }

}
