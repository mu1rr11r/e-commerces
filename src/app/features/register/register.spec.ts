import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Register } from './register';

describe('Register', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register],
    }).compileComponents();

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should mark rePassword as mismatch when it does not match password', () => {
    component.registerForm.patchValue({
      password: 'Test1234',
      rePassword: 'Test1235',
    });

    const rePasswordControl = component.registerForm.get('rePassword');

    expect(rePasswordControl?.hasError('passwordMismatch')).toBeTrue();
    expect(component.registerForm.invalid).toBeTrue();
  });

  it('should send only the API expected signup fields', () => {
    component.registerForm.patchValue({
      name: 'Mohamed',
      email: 'mohamed@example.com',
      password: 'Test1234',
      rePassword: 'Test1234',
      phone: '01012345678',
      terms: true,
    });

    expect(component.buildSignupPayload()).toEqual({
      name: 'Mohamed',
      email: 'mohamed@example.com',
      password: 'Test1234',
      rePassword: 'Test1234',
      phone: '01012345678',
    });
  });
});
