import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ScopeNavComponent } from './scope-nav.component';

describe('ScopeNavComponent', () => {
  let component: ScopeNavComponent;
  let fixture: ComponentFixture<ScopeNavComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ScopeNavComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ScopeNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
