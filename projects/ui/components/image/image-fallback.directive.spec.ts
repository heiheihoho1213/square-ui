import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageFallbackDirective } from './image-fallback.directive';

@Component({
  template: '<img muiImgFallback>',
})
class TestComponent { }

describe('ImageFallbackDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let image;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TestComponent, ImageFallbackDirective ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    image = fixture.debugElement.query(By.directive(ImageFallbackDirective)).nativeElement;
  });

  it('should create an instance', () => {
    expect(image).toBeTruthy();
  });
});
