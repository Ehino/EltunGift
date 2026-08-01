import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinigameComponent } from './minigame.component';

describe('Minigame', () => {
  let component: MinigameComponent;
  let fixture: ComponentFixture<MinigameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinigameComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MinigameComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
