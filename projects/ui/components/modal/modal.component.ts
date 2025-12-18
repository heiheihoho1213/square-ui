import {
  Component,
  OnInit,
  HostBinding,
  ElementRef,
  ComponentFactoryResolver,
  ViewContainerRef,
  ViewChild,
  Injector,
} from '@angular/core';

import {cloneDeep} from 'lodash-es';

import { MuiModalRef } from './modal-ref';
import { MUI_MODAL_DATA } from './modal-token';
import { ComponentType, MuiModalConfig } from './modal.model';

@Component({
  selector: 'mui-modal',
  templateUrl: './modal.component.html',
  providers: [MuiModalRef],
})
export class ModalComponent implements OnInit {
  @HostBinding('class.mui-modal') hostClass = true;
  @ViewChild('modalBody', {
    read: ViewContainerRef,
    static: true,
  }) modalBody: ViewContainerRef;
  config: MuiModalConfig;
  title: string;
  size: string;
  backdropClosable: boolean;
  closable: boolean;

  constructor(
    public modalRef: MuiModalRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private element: ElementRef,
  ) { }

  ngOnInit() {
  }

  attach(component: ComponentType<any>) {
    const { data = {}, closable = true, backdropClosable = false, title, size = 'md', injector: parentInjector } = this.config;

    const injector = Injector.create([
      {
        provide: MUI_MODAL_DATA,
        useValue: cloneDeep(data),
      },
      {
        provide: MuiModalRef,
        useValue: this.modalRef,
      },
    ], parentInjector);

    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(component);
    const childView = this.modalBody.createComponent(componentFactory, undefined, injector);

    this.title = title;
    this.size = size;
    this.backdropClosable = backdropClosable;
    this.closable = closable;
  }

  backdropClose() {
    if (this.backdropClosable) {
      this.close();
    }
  }

  close() {
    this.modalRef.cancel();
  }
}
