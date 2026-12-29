import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainNavbarTop } from './main-navbar-top';

describe('MainNavbarTop', () => {
  let component: MainNavbarTop;
  let fixture: ComponentFixture<MainNavbarTop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainNavbarTop],
    }).compileComponents();

    fixture = TestBed.createComponent(MainNavbarTop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
