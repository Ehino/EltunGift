import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as confetti from 'canvas-confetti';

@Component({
  selector: 'app-kisses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kisses.component.html',
  styleUrls: ['./kisses.component.css']
})
export class KissesComponent {
  @Input() score: number = 0;
  @Output() scoreUpdated = new EventEmitter<number>();
  @Output() completed = new EventEmitter<void>();

  isFinished = false;
  kissScale = 1;

  clickKiss(event: MouseEvent) {
    if (this.isFinished) return;

    let newScore = this.score + 5;
    
    // Анимация пульсации губ
    this.kissScale = 1.3;
    setTimeout(() => this.kissScale = 1, 150);

    if (newScore >= 100) {
      newScore = 100;
      this.isFinished = true;
      this.triggerConfetti(event.clientX, event.clientY);
    }
    
    this.scoreUpdated.emit(newScore);
  }

  triggerConfetti(x: number, y: number) {
    try {
      const fire = (confetti as any).default || confetti;
      if (typeof fire === 'function') {
        fire({ particleCount: 150, spread: 100, origin: { x: x / window.innerWidth, y: y / window.innerHeight }, colors: ['#ff4d6d', '#ffb3c6', '#ffffff'] });
      }
    } catch (e) {}
  }

  finish() {
    this.completed.emit();
  }
}