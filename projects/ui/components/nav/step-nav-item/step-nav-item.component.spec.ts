import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StepNavItemComponent } from './step-nav-item.component';

describe('StepNavItemComponent', () => {
  let component: StepNavItemComponent;
  let fixture: ComponentFixture<StepNavItemComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StepNavItemComponent ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StepNavItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
