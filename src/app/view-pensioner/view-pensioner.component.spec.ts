import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPensionerComponent } from './view-pensioner.component';

describe('ViewPensionerComponent', () => {
  let component: ViewPensionerComponent;
  let fixture: ComponentFixture<ViewPensionerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewPensionerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewPensionerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
