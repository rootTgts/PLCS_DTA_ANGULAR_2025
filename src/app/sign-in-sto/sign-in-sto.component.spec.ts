import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SignInStoComponent } from './sign-in-sto.component';

describe('SignInStoComponent', () => {
  let component: SignInStoComponent;
  let fixture: ComponentFixture<SignInStoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SignInStoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SignInStoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
