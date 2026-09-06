import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Addictions } from './addictions';

describe('Addictions', () => {
  let component: Addictions;
  let fixture: ComponentFixture<Addictions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Addictions],
    }).compileComponents();

    fixture = TestBed.createComponent(Addictions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
