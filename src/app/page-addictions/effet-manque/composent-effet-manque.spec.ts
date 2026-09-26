import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComposentEffetManque } from './composent-effet-manque';

describe('EffetManque', () => {
  let component: ComposentEffetManque;
  let fixture: ComponentFixture<ComposentEffetManque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposentEffetManque],
    }).compileComponents();

    fixture = TestBed.createComponent(ComposentEffetManque);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
