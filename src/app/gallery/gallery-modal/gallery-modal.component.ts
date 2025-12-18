import {
  Component,
  OnInit,
  Inject,
  Injector,
  InjectionToken,
} from '@angular/core';

import { MuiModalService, MUI_MODAL_DATA } from 'manager-ui';
import { GalleryModalContentComponent } from './gallery-modal-content/gallery-modal-content.component';

@Component({
  template: `
    <div>hello</div>
  `,
})
export class GalleryHelloComponent {
}

export const NUMBER_TOKEN = new InjectionToken<number>('GalleryNumberToken');
@Component({
  template: `
    <div>hello {{num}}</div>
  `,
})
export class GalleryInjectComponent {
  constructor(@Inject(NUMBER_TOKEN) public num: number) {
  }
}

@Component({
  template: `
  <div>data {{data | json}}</div>
  `,
})
export class GalleryDataComponent {
  constructor(@Inject(MUI_MODAL_DATA) public data) {
  }
}
@Component({
  selector: 'mui-gallery-modal',
  templateUrl: './gallery-modal.component.html',
  styleUrls: ['./gallery-modal.component.sass'],
  providers: [
    {
      provide: NUMBER_TOKEN,
      useValue: 1234,
    },
  ],
})
export class GalleryModalComponent implements OnInit {

  constructor(
    private modalService: MuiModalService,
    private injector: Injector,
  ) { }

  ngOnInit() {
  }

  openInfoModal() {
    this.modalService.info({
      message: 'This is a info modal.',
    });
  }

  openErrorModal() {
    this.modalService.error({
      message: 'This is an error modal',
    });
  }

  openModalContainer() {
    this.modalService.open(GalleryModalContentComponent, {
      title: 'modal container',
    })
    .subscribe(() => this.modalService.info({
      title: 'info',
      message: 'modal has been close',
    }));
  }

  openConfirmModal() {
    this.modalService.confirm({
      title: 'Confirm',
      message: 'This is a confirm modal.',
    })
    .subscribe(
      () => {
        // Confirm To Do
        this.modalService.info({
          title: 'info',
          message: 'You click confirm',
        });
      },
    );
  }

  openHelloModal() {
    this.modalService.open(GalleryHelloComponent, {
      backdropClosable: true,
    });
  }

  openInjectModal() {
    this.modalService.open(GalleryInjectComponent, {
      injector: this.injector,
      backdropClosable: true,
    });
  }

  openDataModal() {
    this.modalService.open(GalleryDataComponent, {
      data: {name: 'hello'},
      backdropClosable: true,
    });
  }
}
