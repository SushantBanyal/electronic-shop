import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Refrigerator } from './refrigerator';

describe('Refrigerator', () => {
  let component: Refrigerator;
  let fixture: ComponentFixture<Refrigerator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Refrigerator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Refrigerator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
