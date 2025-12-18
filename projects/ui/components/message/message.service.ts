import { Injectable } from '@angular/core';
import {
  Overlay,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';

import {
  MessageData,
  MessageDataFilled,
  MessageDataOptions,
} from './message.model';
import { MessageConfig } from './message-config.model';
import { MessageContainerComponent } from './message-container/message-container.component';

@Injectable()
export class MuiMessageService {

  private _idPrefix = 'message-';
  private counter = 0; // Id counter for messages
  private container: MessageContainerComponent;
  private overlayRef: OverlayRef;

  constructor(
    private overlay: Overlay,
  ) {}

  private createConatiner() {

    this.overlayRef = this.overlay.create();

    const messageContainerPortal = new ComponentPortal(MessageContainerComponent);
    const messageContainerRef = this.overlayRef.attach(messageContainerPortal);

    return messageContainerRef.instance;
  }

  private remove(messageId?: string): void {
    if (messageId) {
      this.container.removeMessage(messageId);
    } else {
      this.container.removeMessageAll();
    }
  }

  private createMessage(message: MessageData, options?: MessageDataOptions): MessageDataFilled {
    if (!this.container) {
      this.container = this.createConatiner();
      this.container.afterClose.subscribe(() => {
        this.overlayRef.detachBackdrop();
        this.overlayRef.dispose();
        this.container = null;
      });
    }

    const resultMessage: MessageDataFilled = Object.assign(message, {
      messageId: this._generateMessageId(),
      options: options,
      createdAt: new Date(),
    });
    this.container.createMessage(resultMessage);

    return resultMessage;
  }

  private _generateMessageId(): string {
    return this._idPrefix + this.counter++;
  }

  success(content: string, options?: MessageDataOptions) {
    return this.createMessage({ type: 'success', content: content }, options);
  }

  error(content: string, options?: MessageDataOptions) {
    return this.createMessage({ type: 'error', content: content }, options);
  }

  info(content: string, options?: MessageDataOptions) {
    return this.createMessage({ type: 'info', content: content }, options);
  }

  warning(content: string, options?: MessageDataOptions) {
    return this.createMessage({ type: 'warning', content: content }, options);
  }

  loading(content: string, options?: MessageDataOptions) {
    return this.createMessage({ type: 'loading', content: content }, options);
  }

  create(type: string, content: string, options?: MessageDataOptions) {
    return this.createMessage({ type: type as any, content: content }, options);
  }

}
