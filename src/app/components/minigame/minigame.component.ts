import { Component, Output, EventEmitter, Input, OnInit, OnDestroy, HostListener, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

type GamePhase = 'catching' | 'chest';

@Component({
  selector: 'app-minigame',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './minigame.component.html',
  styleUrls: ['./minigame.component.css']
})
export class MinigameComponent implements OnInit, OnDestroy {
  @Input() photosCaught = 0;
  @Input() heartsCaught = 0;
  @Input() target = 5;
  @Output() completed = new EventEmitter<void>();

  phase: GamePhase = 'catching';

  carrot = { x: 0, y: 0, vx: 0, vy: 0, isDragging: false, hits: 0, broken: false, grabbedOnce: false };
  key = { x: 0, y: 0, isDragging: false, unlocked: false };
  chest = { x: 0, y: 0, w: 200, h: 160, open: false };

  private lastMouse = { x: 0, y: 0 };
  private animationFrameId: number = 0;
  private transitionStarted = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.chest.x = window.innerWidth / 2 - this.chest.w / 2;
    this.chest.y = window.innerHeight - this.chest.h - 50;
  }

  ngOnChanges() {
    if (this.photosCaught >= this.target && this.heartsCaught >= this.target && this.phase === 'catching' && !this.transitionStarted) {
      this.transitionStarted = true;
      setTimeout(() => {
        this.phase = 'chest';
        this.initPhysics();
      }, 2000);
    }
  }

  initPhysics() {
    this.carrot.x = window.innerWidth / 2;
    this.carrot.y = 150; // Висит сверху и ждет
    this.physicsLoop();
  }

  physicsLoop = () => {
    if (this.phase !== 'chest') return;

    if (!this.carrot.broken && !this.carrot.isDragging && this.carrot.grabbedOnce) {
      this.carrot.vy += 0.8; // Гравитация включается только после первого броска
      this.carrot.x += this.carrot.vx;
      this.carrot.y += this.carrot.vy;
      this.carrot.vx *= 0.99; // Трение воздуха

      let bounced = false;
      const bounceForce = 0.75;
      
      // Считаем СИЛУ удара (скорость перед столкновением)
      const impactSpeed = Math.sqrt(this.carrot.vx * this.carrot.vx + this.carrot.vy * this.carrot.vy);

      if (this.carrot.y > window.innerHeight - 80) {
        this.carrot.y = window.innerHeight - 80;
        if (Math.abs(this.carrot.vy) > 5) bounced = true;
        this.carrot.vy *= -bounceForce;
        if (Math.abs(this.carrot.vy) < 2) this.carrot.vy = 0; 
      }
      if (this.carrot.x < 50) {
        this.carrot.x = 50;
        if (Math.abs(this.carrot.vx) > 5) bounced = true;
        this.carrot.vx *= -bounceForce;
      }
      if (this.carrot.x > window.innerWidth - 50) {
        this.carrot.x = window.innerWidth - 50;
        if (Math.abs(this.carrot.vx) > 5) bounced = true;
        this.carrot.vx *= -bounceForce;
      }
      if (this.carrot.y < 50) {
        this.carrot.y = 50;
        if (Math.abs(this.carrot.vy) > 5) bounced = true;
        this.carrot.vy *= -bounceForce;
      }

      // ТРЕСКАЕТСЯ ТОЛЬКО ПРИ СИЛЬНОМ БРОСКЕ (> 30)
      if (bounced && impactSpeed > 30) {
        this.carrot.hits++;
        if (this.carrot.hits >= 3) {
          this.breakCarrot();
        }
      }
    }

    this.cdr.detectChanges();
    this.animationFrameId = requestAnimationFrame(this.physicsLoop);
  }

  breakCarrot() {
    this.carrot.broken = true;
    this.key.x = this.carrot.x;
    this.key.y = this.carrot.y; 
  }
  
  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    if (this.phase !== 'chest') return;

    if (this.carrot.isDragging) {
      this.carrot.vx = (e.clientX - this.lastMouse.x) * 0.9;
      this.carrot.vy = (e.clientY - this.lastMouse.y) * 0.9;
      this.carrot.x = e.clientX;
      this.carrot.y = e.clientY;
    } else if (this.key.isDragging) {
      this.key.x = e.clientX;
      this.key.y = e.clientY;
    }
    this.lastMouse = { x: e.clientX, y: e.clientY };
  }

  @HostListener('window:mouseup')
  onMouseUp() {
    if (this.carrot.isDragging) this.carrot.isDragging = false;
    
    if (this.key.isDragging) {
      this.key.isDragging = false;
      const dx = Math.abs(this.key.x - (this.chest.x + this.chest.w/2));
      const dy = Math.abs(this.key.y - (this.chest.y + this.chest.h/2));
      
      // Если поднесли к замочной скважине
      if (dx < 80 && dy < 80) {
        this.openChest();
      }
    }
  }

  startDragCarrot(e: MouseEvent) {
    if (this.carrot.broken) return;
    this.carrot.isDragging = true;
    this.carrot.grabbedOnce = true; // Запускаем гравитацию
    this.lastMouse = { x: e.clientX, y: e.clientY };
    this.carrot.vx = 0; this.carrot.vy = 0;
  }

  startDragKey(e: MouseEvent) {
    this.key.isDragging = true;
  }

  openChest() {
    this.key.unlocked = true;
    this.chest.open = true;
    setTimeout(() => this.completed.emit(), 3000); 
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationFrameId);
  }
}