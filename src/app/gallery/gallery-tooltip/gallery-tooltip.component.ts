import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'mui-gallery-tooltip',
  templateUrl: './gallery-tooltip.component.html',
  styleUrls: ['./gallery-tooltip.component.sass'],
})
export class GalleryTooltipComponent implements OnInit {
  topPositions = ['topLeft', 'top', 'topRight'];
  middlePositions = ['left', 'right'];
  bottomPositions = ['bottomLeft', 'bottom', 'bottomRight'];
  iconStatus = ['expire', 'stopped', 'running', 'created', 'progress', 'danger', 'warning'];
  constructor() { }

  ngOnInit() {
  }

}
