import {
  Component,
  NO_ERRORS_SCHEMA,
  Input,
} from '@angular/core';
import {
  async,
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { MaskDirective } from './mask.directive';


@Component({
  selector: 'mui-mask',
  template: '<div [muiMask]="show"></div>',
})
class TestComponent {
  show;
}

describe('MaskDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let host: Element;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [
        MaskDirective,
        TestComponent,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    host = fixture.debugElement.query(By.directive(MaskDirective)).nativeElement;
    fixture.detectChanges();
  });

  it('should hide mask initially', () => {
    expect(host.children.length).toBe(0);
  });

  it('should show mask if input muiMask is set to true', () => {
    component.show = true;
    fixture.detectChanges();
    expect(host.children.length).toBe(1);
    const mask = host.children[0];
    expect(mask.classList.contains('mui-mask')).toBe(true);
  });
});
