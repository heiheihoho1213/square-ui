import { Component, OnInit } from '@angular/core';

@Component({
  templateUrl: './gallery-input.component.html',
  styleUrls: ['./gallery-input.component.sass'],
})
export class GalleryInputComponent {
  file: any;
  fileName: string;
  text = '';
  blank = '';
}
