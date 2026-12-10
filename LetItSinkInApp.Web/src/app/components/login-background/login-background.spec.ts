import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginBackground } from './login-background';

describe('LoginBackground', () => {
  let component: LoginBackground;
  let fixture: ComponentFixture<LoginBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
