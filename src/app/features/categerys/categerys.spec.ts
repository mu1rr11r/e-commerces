import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Categerys } from './categerys';

describe('Categerys', () => {
  let component: Categerys;
  let fixture: ComponentFixture<Categerys>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Categerys],
    }).compileComponents();

    fixture = TestBed.createComponent(Categerys);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
