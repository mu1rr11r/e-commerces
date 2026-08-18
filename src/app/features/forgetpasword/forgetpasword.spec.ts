import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Forgetpasword } from './forgetpasword';

describe('Forgetpasword', () => {
  let component: Forgetpasword;
  let fixture: ComponentFixture<Forgetpasword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Forgetpasword],
    }).compileComponents();

    fixture = TestBed.createComponent(Forgetpasword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
