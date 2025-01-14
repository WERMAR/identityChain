import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginMetamaskComponent } from './login-metamask.component';

describe('RegistrationMetamaskComponent', () => {
  let component: LoginMetamaskComponent;
  let fixture: ComponentFixture<LoginMetamaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginMetamaskComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginMetamaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
