import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QotdPage } from './qotd-page';

describe('QotdPage', () => {
  let component: QotdPage;
  let fixture: ComponentFixture<QotdPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QotdPage],
    }).compileComponents();

    fixture = TestBed.createComponent(QotdPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
