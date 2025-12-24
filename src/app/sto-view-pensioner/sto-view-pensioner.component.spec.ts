import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoViewPensionerComponent } from './sto-view-pensioner.component';

describe('StoViewPensionerComponent', () => {
  let component: StoViewPensionerComponent;
  let fixture: ComponentFixture<StoViewPensionerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoViewPensionerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoViewPensionerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
