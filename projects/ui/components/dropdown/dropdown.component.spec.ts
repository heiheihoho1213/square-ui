import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CdkConnectedOverlayDirective, FilterPipeMock } from '../../mock';

import { DropdownComponent } from './dropdown.component';


describe('DropdownComponent', () => {
  let component: DropdownComponent;
  let fixture: ComponentFixture<DropdownComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
        DropdownComponent,
        CdkConnectedOverlayDirective,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should set size', () => {
    const sizes = ['sm', 'md', 'lg'];
    const widths = [5, 10, 15];
    sizes.forEach((s, i) => {
      component.size = s;
      expect(component.width).toBe(widths[i]);
    });
  });
});
