import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignUpBackground } from './sign-up-background';

describe('SignUpBackground', () => {
  let component: SignUpBackground;
  let fixture: ComponentFixture<SignUpBackground>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpBackground],
    }).compileComponents();

    fixture = TestBed.createComponent(SignUpBackground);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
