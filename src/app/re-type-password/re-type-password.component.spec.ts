import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReTypePasswordComponent } from './re-type-password.component';

describe('ReTypePasswordComponent', () => {
  let component: ReTypePasswordComponent;
  let fixture: ComponentFixture<ReTypePasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReTypePasswordComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReTypePasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
