import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as confetti from 'canvas-confetti';

@Component({
  selector: 'app-envelope',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './envelope.component.html',
  styleUrls: ['./envelope.component.css']
})
export class EnvelopeComponent {
  isOpen = false;
  
  // Переменные для замочка
  lockClicks = 0;
  isUnlocked = false;

  constructor(private cdr: ChangeDetectorRef) {}

  openEnvelope() {
    if (this.isOpen) return;
    this.isOpen = true;
    this.cdr.detectChanges();
    
    // Салют бахнет, когда письмо раскроется
    setTimeout(() => {
      this.triggerFinaleConfetti();
    }, 800);
  }

  clickLock(event: MouseEvent) {
    event.stopPropagation(); // Чтобы клик не ушел дальше
    if (this.isUnlocked) return;
    
    this.lockClicks++;
    this.cdr.detectChanges();

    if (this.lockClicks >= 3) {
      this.isUnlocked = true;
      // Дополнительный мини-салют при разбивании замка
      setTimeout(() => this.triggerLockBreakConfetti(event.clientX, event.clientY), 100);
    }
  }

  triggerFinaleConfetti() {
    try {
      const fire = (confetti as any).default || confetti;
      const duration = 4000;
      const end = Date.now() + duration;

      const frame = () => {
        fire({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0, y: 0.8 }, colors: ['#ff4d6d', '#ffb3c6', '#ffffff'] });
        fire({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1, y: 0.8 }, colors: ['#ff4d6d', '#ffb3c6', '#ffffff'] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    } catch (e) {}
  }

  triggerLockBreakConfetti(x: number, y: number) {
    try {
      const fire = (confetti as any).default || confetti;
      fire({ particleCount: 50, spread: 60, origin: { x: x / window.innerWidth, y: y / window.innerHeight }, colors: ['#555555', '#cccccc'] });
    } catch (e) {}
  }
}