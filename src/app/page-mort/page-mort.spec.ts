import { ComponentFixture, TestBed } from '@angular/core/testing';
import {  PageMort } from './page-mort';

describe('PageMort', () => {
  let component: PageMort;
  let fixture: ComponentFixture<PageMort>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageMort],
    }).compileComponents();

    fixture = TestBed.createComponent(PageMort);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
