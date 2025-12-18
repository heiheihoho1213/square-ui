import { Injector } from '@angular/core';

export type ComponentType<T> = new (...args: any[]) => T;

export interface MuiModalConfig {
  // 弹框标题
  title?: string;

  // 弹框内容模块输入
  data?: any;

  // 弹框内容模块定制注入
  injector?: Injector;

  // 是否显示右上角的关闭按钮
  closable?: boolean;

  // 是否允许点击背景关闭弹窗
  backdropClosable?: boolean;

  // 弹窗的大小
  size?: string;
}

export interface ResponseError {
  message?: string;
}
