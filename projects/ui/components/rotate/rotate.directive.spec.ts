import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RotateDirective } from './rotate.directive';

@Component({
  template: '<div muiRotate>loading</div>',
})
class TestComponent { }

describe('RotateDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let rotate;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TestComponent, RotateDirective ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    rotate = fixture.debugElement.query(By.directive(RotateDirective)).nativeElement;
  });

  it(`should created`, () => {
    expect(component).toBeTruthy();
  });
});
