import { NO_ERRORS_SCHEMA, SimpleChange } from '@angular/core';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslatePipeMock } from '../../mock';
import { SubmenuItem, SubmenuComponent } from './submenu.component';

describe('SubmenuComponent', () => {
  let component: SubmenuComponent;
  let fixture: ComponentFixture<SubmenuComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [
        SubmenuComponent,
        TranslatePipeMock,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubmenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('set `_items` automatically when `items` changes', () => {
    component.ngOnChanges({
      items: {
        currentValue: [
          {
            name: 'hello',
            url: '/path/to/hello',
          },
        ],
      },
    });
    fixture.detectChanges();
    expect(component._items).toEqual([
      {
        url: '/path/to/hello',
        imgSrc: '/submenu/hello.png',
        title: 'hello',
      },
    ]);
  });

  it('should ignore when `items` is undefined', () => {
    component.ngOnChanges({
      items: {
        currentValue: null,
      },
    });
    fixture.detectChanges();
    expect(component._items).toEqual([]);
  });

  it('should toggle component when clicking head', () => {
    expect(fixture.debugElement.classes.collapsed).toBe(true);
    component.toggle();
    fixture.detectChanges();
    expect(fixture.debugElement.classes.collapsed).toBe(false);
    component.toggle();
    fixture.detectChanges();
    expect(fixture.debugElement.classes.collapsed).toBe(true);
  });
});
