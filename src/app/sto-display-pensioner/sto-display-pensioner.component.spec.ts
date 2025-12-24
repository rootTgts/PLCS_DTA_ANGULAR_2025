import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoDisplayPensionerComponent } from './sto-display-pensioner.component';

describe('StoDisplayPensionerComponent', () => {
  let component: StoDisplayPensionerComponent;
  let fixture: ComponentFixture<StoDisplayPensionerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StoDisplayPensionerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoDisplayPensionerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
