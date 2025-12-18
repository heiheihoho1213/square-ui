import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageDirective } from './image.directive';

@Component({
  template: '<img muiImg="nav/service.png">',
})
class TestComponent { }

describe('ImageDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let image;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TestComponent, ImageDirective ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    image = fixture.debugElement.query(By.directive(ImageDirective)).nativeElement;
  });

  it(`should set src with '/assets' prefix`, () => {
    expect(image.src).toContain('/assets/nav/service.png');
  });
});
