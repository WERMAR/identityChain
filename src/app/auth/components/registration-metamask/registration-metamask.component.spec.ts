import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationMetamaskComponent } from './registration-metamask.component';

describe('RegistrationMetamaskComponent', () => {
  let component: RegistrationMetamaskComponent;
  let fixture: ComponentFixture<RegistrationMetamaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationMetamaskComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrationMetamaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
