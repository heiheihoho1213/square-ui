import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-button',
  templateUrl: './gallery-button.component.html',
  styleUrls: ['./gallery-button.component.sass'],
})
export class GalleryButtonComponent implements OnInit {
  btnColors = ['primary', 'default', 'success', 'danger', 'link'];
  constructor() { }

  ngOnInit() {
  }

}
