import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dateiles } from './dateiles';

describe('Dateiles', () => {
  let component: Dateiles;
  let fixture: ComponentFixture<Dateiles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dateiles],
    }).compileComponents();

    fixture = TestBed.createComponent(Dateiles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
