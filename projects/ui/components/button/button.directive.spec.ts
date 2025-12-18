import { ButtonDirective } from './button.directive';
import { Input, Component, SimpleChanges, SimpleChange } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  template: '<button muiBtn [color]="color" [size]="size">btn</button>',
})
class ButtonComponent {
  color: string;
  size: string;
}

describe('ButtonDirective', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;
  let button: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ButtonComponent, ButtonDirective ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    button = fixture.debugElement.query(By.css('button')).nativeElement;
    fixture.detectChanges();
  });

  it('should render button', () => {
    expect(button).toBeDefined();
  });

  it('should have .mui-btn class', () => {
    expect(button.classList.contains('mui-btn')).toBeTruthy();
  });

  it('should set color class', () => {
    component.color = 'danger';
    fixture.detectChanges();
    expect(button.classList.contains('mui-btn-danger')).toBeTruthy();
  });

  it('should set size', () => {
    ['sm', 'xs', 'md'].forEach((size) => {
      component.size = size;
      fixture.detectChanges();
      expect(button.classList.contains(`mui-btn-${size}`)).toBeTruthy();
    });
  });

});
