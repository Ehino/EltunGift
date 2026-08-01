import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.css']
})
export class IntroComponent {
  @Output() startQuiz = new EventEmitter<void>();

  // Три стадии начального экрана
  stage: 'initial' | 'question' | 'angry' = 'initial';
  
  // Счетчик попыток поймать кнопку
  refuseHovers = 0;
  
  noBtnStyle = { top: '0px', left: '0px' };

  get yesScale() { return Math.min(1 + this.refuseHovers * 0.15, 2.0); }
  get noScale() { return Math.max(1 - this.refuseHovers * 0.1, 0.4); }

  moveNoButton() {
    this.refuseHovers++;
    
    const randomX = (Math.random() - 0.5) * 160;
    const randomY = (Math.random() - 0.5) * 160;
    
    this.noBtnStyle = {
      top: `${randomY}px`,
      left: `${randomX}px`
    };
  }

  clickNo() {
    this.stage = 'question';
  }

  // Если одумалась и нажала "Люблю"
  clickLove() {
    this.stage = 'initial';
    this.refuseHovers = 0; 
    this.noBtnStyle = { top: '0px', left: '0px' };
  }

  // Если осмелилась нажать "Не люблю"
  clickNotLove() {
    this.stage = 'angry';
  }

  // Запуск квиза
  onStart() {
    this.startQuiz.emit();
  }
}