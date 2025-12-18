import { Component, OnInit } from '@angular/core';

import { MuiMessageService } from 'manager-ui';

@Component({
  selector: 'mui-gallery-message',
  templateUrl: './gallery-message.component.html',
  styleUrls: ['./gallery-message.component.sass'],
})
export class GalleryMessageComponent implements OnInit {

  constructor(
    private message: MuiMessageService,
  ) { }

  ngOnInit() {
  }

  openInfoMessage() {
    this.message.info('这是一个普通消息');
  }

  openSuccessMessage() {
    this.message.success('这是一个成功提示');
  }

  openWarningMessage() {
    this.message.warning('这是一个警告提示');
  }

  openErrorMessage() {
    this.message.error('这是一个错误提示');
  }

  openLoadingMessage() {
    this.message.loading('加载中');
  }

}
