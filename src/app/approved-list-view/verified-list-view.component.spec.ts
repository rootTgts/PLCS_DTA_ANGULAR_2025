import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifiedListViewComponent } from './verified-list-view.component';

describe('VerifiedListViewComponent', () => {
  let component: VerifiedListViewComponent;
  let fixture: ComponentFixture<VerifiedListViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerifiedListViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerifiedListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
