import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayPensionerComponent } from './display-pensioner.component';

describe('DisplayPensionerComponent', () => {
  let component: DisplayPensionerComponent;
  let fixture: ComponentFixture<DisplayPensionerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DisplayPensionerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DisplayPensionerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
