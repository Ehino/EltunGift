import { Component, OnInit, OnDestroy, Input, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FloatingItem {
  id: number;
  type: 'photo' | 'heart';
  x: number;
  duration: number;
  rotation: number;
  size: number;
  content: string;
  caption?: string;
  opened: boolean;
  paused: boolean;
  caught: boolean; // Флаг для игры
}

@Component({
  selector: 'app-background',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './background.component.html',
  styleUrls: ['./background.component.css']
})
export class BackgroundComponent implements OnInit, OnDestroy, OnChanges {
  @Input() score: number = 0;
  @Input() isMinigame: boolean = false; // Сигнал старта игры
  @Output() itemCaught = new EventEmitter<'photo' | 'heart'>();

  items: FloatingItem[] = [];
  private intervalId: any;
  private photoIndex = 1;

  compliments = ["Ты моя моковка 🥕", "У тебя самые красивые глаза ✨", "Обожаю твою улыбку", "Ты делаешь меня счастливым", "Люблю тебя безумно!", "Моя самая нежная...", "С тобой каждый миг идеален ❤️"];
  captions = ["Наш день", "Обожаю это фото", "Любовь", "Тут мы такие милые", "Счастливые моменты"];

  private complimentBag: string[] = [];
  private captionBag: string[] = [];

  getUniqueText(type: 'compliment' | 'caption'): string {
    if (type === 'compliment') {
      if (this.complimentBag.length === 0) this.complimentBag = [...this.compliments].sort(() => Math.random() - 0.5);
      return this.complimentBag.pop() || '';
    } else {
      if (this.captionBag.length === 0) this.captionBag = [...this.captions].sort(() => Math.random() - 0.5);
      return this.captionBag.pop() || '';
    }
  }

  ngOnInit() {
    this.startSpawning();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['isMinigame']) {
      this.startSpawning();
    }
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  startSpawning() {
    if (this.intervalId) clearInterval(this.intervalId);
    
    const speed = this.isMinigame ? 600 : 3000;
    
    if (this.isMinigame) {
      for(let i=0; i<4; i++) this.spawnItem();
    } else {
      this.spawnItem(); this.spawnItem(); this.spawnItem();
    }

    this.intervalId = setInterval(() => this.spawnItem(), speed);
  }

  spawnItem() {
    const isPhoto = Math.random() > (this.isMinigame ? 0.5 : 0.6);
    const id = Date.now() + Math.random();

    const newItem: FloatingItem = {
      id,
      type: isPhoto ? 'photo' : 'heart',
      x: Math.random() * 70 + 10,
      duration: this.isMinigame ? (Math.random() * 4 + 4) : (Math.random() * 10 + 20),
      rotation: (Math.random() - 0.5) * 40,
      size: isPhoto ? (this.isMinigame ? 100 : Math.random() * 30 + 140) : (this.isMinigame ? 160 : 240), 
      content: isPhoto ? `/photo/photo_${this.photoIndex}.jpg` : this.getUniqueText('compliment'),
      caption: isPhoto ? this.getUniqueText('caption') : '',
      opened: false, paused: false, caught: false
    };

    if (isPhoto) this.photoIndex = this.photoIndex >= 35 ? 1 : this.photoIndex + 1;

    this.items.push(newItem);
    setTimeout(() => { this.items = this.items.filter(i => i.id !== id); }, (newItem.duration + 2) * 1000);
  }

  trackById(index: number, item: FloatingItem) { return item.id; }

  catchItem(item: FloatingItem, event: MouseEvent) {
    if (this.isMinigame) {
      event.stopPropagation();
      if (item.caught) return;
      item.caught = true; 
      this.itemCaught.emit(item.type);
    }
  }

  toggleHeart(item: FloatingItem, event: MouseEvent) {
    if (this.isMinigame) {
      this.catchItem(item, event); 
      return;
    }
    
    event.stopPropagation();
    if (item.type === 'heart' && !item.opened) {
      item.opened = true; item.paused = true;
      setTimeout(() => { item.opened = false; item.paused = false; }, 3000);
    }
  }
}