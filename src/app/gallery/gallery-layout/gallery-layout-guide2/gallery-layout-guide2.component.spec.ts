import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryLayoutGuide2Component } from './gallery-layout-guide2.component';

describe('GalleryLayoutGuide2Component', () => {
  let component: GalleryLayoutGuide2Component;
  let fixture: ComponentFixture<GalleryLayoutGuide2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GalleryLayoutGuide2Component ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GalleryLayoutGuide2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
