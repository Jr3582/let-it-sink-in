import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Qotd } from './qotd';

describe('Qotd', () => {
  let component: Qotd;
  let fixture: ComponentFixture<Qotd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Qotd],
    }).compileComponents();

    fixture = TestBed.createComponent(Qotd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
