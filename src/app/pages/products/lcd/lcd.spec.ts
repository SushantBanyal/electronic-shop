import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lcd } from './lcd';

describe('Lcd', () => {
  let component: Lcd;
  let fixture: ComponentFixture<Lcd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lcd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lcd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
