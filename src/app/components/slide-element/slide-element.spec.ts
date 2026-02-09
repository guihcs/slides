import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlideElement } from './slide-element';

describe('SlideElement', () => {
  let component: SlideElement;
  let fixture: ComponentFixture<SlideElement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideElement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlideElement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
