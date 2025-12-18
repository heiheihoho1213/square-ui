import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryLoadingComponent } from './gallery-loading.component';

describe('GalleryLoadingComponent', () => {
  let component: GalleryLoadingComponent;
  let fixture: ComponentFixture<GalleryLoadingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GalleryLoadingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GalleryLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
