import { Component, OnInit, Host } from '@angular/core';
import { MuiModalRef } from 'manager-ui';
import { MuiModalService } from 'manager-ui';

@Component({
  selector: 'mui-gallery-modal-content',
  templateUrl: './gallery-modal-content.component.html',
  styleUrls: ['./gallery-modal-content.component.sass'],
})
export class GalleryModalContentComponent implements OnInit {

  constructor(
    private modalRef: MuiModalRef,
    private modalService: MuiModalService,
  ) { }

  ngOnInit() {
    this.modalRef.beforeClose.subscribe(() => this.modalRef.close());
  }

}
