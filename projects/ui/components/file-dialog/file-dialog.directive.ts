import {
  Directive,
  Input,
  Output,
  EventEmitter,
  HostListener,
} from '@angular/core';
import { async } from '@angular/core/testing';

@Directive({
  selector: '[muiFileDialog]',
  exportAs: 'muiFileDialog',
})
export class FileDialogDirective {
  @Input() muiFileDialog: any;
  @Input() muiFileDialogType = 'file';
  @Input() muiFileDialogName = '';
  @Output() muiFileDialogNameChange = new EventEmitter();
  @Output() muiFileDialogChange = new EventEmitter();

  file: File;

  @HostListener('click') onHostClick() {
    const input: HTMLInputElement = document.createElement('input');
    input.type = 'file';
    input.click();
    input.addEventListener('change', (event: any) => {
      const {files} = event.target;
      this.file = files[0] || null;

      if (this.file) {
        this.emit(this.file);
      }
    });
  }

  async emit (file: File) {
    if (this.muiFileDialogType === 'text') {
      const texts = await this.readAsText(file);
      this.muiFileDialogChange.emit(texts);
    } else {
      this.muiFileDialogChange.emit(file);
    }
    this.muiFileDialogNameChange.emit(file.name);
  }

  readAsText(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        resolve(reader.result);
      };

      reader.onerror = () => {
        reject(reader.error);
      };

      reader.readAsText(file);
    });
  }

  constructor() { }

}
