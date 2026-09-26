import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageAddictions } from './page-addictions.component';

describe('Addictions', () => {
  let component: PageAddictions;
  let fixture: ComponentFixture<PageAddictions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageAddictions],
    }).compileComponents();

    fixture = TestBed.createComponent(PageAddictions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
