import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IntroComponent } from './components/intro/intro.component';
import { QuizComponent } from './components/quiz/quiz.component';
import { EnvelopeComponent } from './components/envelope/envelope.component';
import { BackgroundComponent } from './components/background/background.component';
import { MinigameComponent } from './components/minigame/minigame.component'; 
import { KissesComponent } from './components/kisses/kisses.component';

export type Stage = 'intro' | 'trap' | 'quiz' | 'minigame' | 'kisses' | 'envelope';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, IntroComponent, QuizComponent, EnvelopeComponent, BackgroundComponent, MinigameComponent, KissesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  currentStage: Stage = 'intro';
  loveScore: number = 0;
  quizStartIndex: number = 0;
  
  photosCaught = 0;
  heartsCaught = 0;
  minigameTarget = 5;

  changeStage(stage: Stage) {
    this.currentStage = stage;
  }

  updateScore(score: number) {
    this.loveScore = Math.min(100, score);
  }

  handleQuizEvent(event: string) {
    if (event === 'minigame') {
      this.currentStage = 'minigame';
      this.photosCaught = 0;
      this.heartsCaught = 0;
    } else if (event === 'kisses') {
      this.currentStage = 'kisses';
    } else if (event === 'envelope') {
      this.currentStage = 'envelope';
    }
  }

  handleCatch(type: 'photo' | 'heart') {
    if (this.currentStage !== 'minigame') return;
    
    if (type === 'photo' && this.photosCaught < this.minigameTarget) this.photosCaught++;
    if (type === 'heart' && this.heartsCaught < this.minigameTarget) this.heartsCaught++;
  }

  finishMinigame() {
    this.quizStartIndex = 10;
    this.currentStage = 'quiz';
  }
}