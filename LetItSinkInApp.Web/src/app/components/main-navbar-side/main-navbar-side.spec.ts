import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainNavbarSide } from './main-navbar-side';

describe('MainNavbarSide', () => {
  let component: MainNavbarSide;
  let fixture: ComponentFixture<MainNavbarSide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainNavbarSide],
    }).compileComponents();

    fixture = TestBed.createComponent(MainNavbarSide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
