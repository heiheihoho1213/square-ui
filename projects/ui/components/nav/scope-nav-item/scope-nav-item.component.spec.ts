import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslatePipeMock } from '../../../mock';

import { ScopeNavItemComponent } from './scope-nav-item.component';

describe('ScopeNavItemComponent', () => {
  let component: ScopeNavItemComponent;
  let fixture: ComponentFixture<ScopeNavItemComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [
        ScopeNavItemComponent,
        TranslatePipeMock,
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ScopeNavItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should get icon', () => {
    component.active = true;
    expect(component.getIcon()).toBe('play-circle');

    component.active = false;
    component.finished = true;
    expect(component.getIcon()).toBe('check-circle');
  });
});
