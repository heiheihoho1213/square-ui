import { Injectable } from '@angular/core';
import { Router, Event, NavigationStart } from '@angular/router';
import { Overlay, OverlayRef, OverlayConfig } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Observable } from 'rxjs';

import { ModalConfirmComponent } from './modal-confirm/modal-confirm.component';
import { ModalInfoComponent } from './modal-info/modal-info.component';
import { ModalComponent } from './modal.component';
import { ComponentType, MuiModalConfig, ResponseError } from './modal.model';
import { MuiTranslateService } from '../i18n/i18n.module';

export interface ConfirmModalConfig {
  title?: string;
  message: string;
  size?: string;
  // 确定按钮文字
  confirmContent?: string;
  // 确定按钮类型
  confirmType?: string;
  // 如果true，则确定next:true, 取消next:false
  emitAll?: boolean;
}

export interface InfoModalConfig {
  title?: string;
  message: string;
  size?: string;
}

export interface ErrorModalConfig {
  title?: string;
  message: string;
  size?: string;
}


@Injectable()
export class MuiModalService {
  private cache = [];
  apiError = this._apiError.bind(this);

  constructor(
    private overlay: Overlay,
    router: Router,
    private translate: MuiTranslateService,
  ) {
    // 在路由开始变化时关闭当前所有对话框
    router.events.subscribe((event: Event) => {
      if (!(event instanceof NavigationStart)) {
        return;
      }
      if (this.cache.length) {
        this.closeAll();
      }
    });
  }

  closeAll() {
    this.cache.forEach((modalInstance: ModalComponent) => {
      modalInstance.modalRef.cancel();
    });
  }

  private addCache(modalInstance: ModalComponent) {
    this.cache.push(modalInstance);
  }

  private removeCache(modalInstance: ModalComponent) {
    const idx = this.cache.indexOf(modalInstance);
    this.cache.splice(idx, 1);
  }

  createOverlay(): OverlayRef {
    const overlayConfig = new OverlayConfig({
      hasBackdrop: true,
      backdropClass: 'mui-modal-backdrop',
    });
    const overlayRef = this.overlay.create(overlayConfig);
    return overlayRef;
  }

  confirm(config: ConfirmModalConfig): Observable<any> {
    const {
      title = 'MUI.MODAL.CONFIRM',
      message,
      size,
      confirmContent,
      confirmType,
      emitAll,
    } = config;
    return this.open(ModalConfirmComponent, {
      title,
      data: {
        message,
        confirmContent,
        confirmType,
        emitAll,
      },
      size: size || 'md',
    });
  }

  info(config: InfoModalConfig): Observable<any> {
    const { title = 'MUI.MODAL.INFO', message, size } = config;
    return this.open(ModalInfoComponent, {
      title,
      data: { message },
      size: size || 'md',
    });
  }

  error(config: ErrorModalConfig) {
    const { title = 'MUI.MODAL.ERROR', message, size } = config;
    return this.open(ModalInfoComponent, {
      title,
      data: {
        message,
        type: 'error',
      },
      size: size || 'md',
    });
  }

  open<T>(component: ComponentType<T>, config: MuiModalConfig = {}): Observable<any> {
    const overlayRef = this.createOverlay();
    const modalContainerPortal = new ComponentPortal(ModalComponent);
    const modalContainerRef = overlayRef.attach(modalContainerPortal);
    const modalContainerInstance = modalContainerRef.instance;

    modalContainerRef.instance.config = config;
    modalContainerRef.instance.attach(component);

    this.addCache(modalContainerInstance);

    const complete = () => {
      overlayRef.detachBackdrop();
      overlayRef.dispose();
      this.removeCache(modalContainerInstance);
    };

    modalContainerInstance.modalRef.afterClose.subscribe({ complete });

    return modalContainerRef.instance.modalRef.afterClose.asObservable();
  }

  private _apiError(error: ResponseError): Observable<any> {
    const defaultMsg = this.translate.translateKey('MUI.MODAL.UNKNOWN_ERROR');
    const message = error.message || defaultMsg;
    return this.info({
      title: 'MUI.MODAL.ERROR',
      message,
    });
  }
}
