import { Component, Input, Output, EventEmitter, OnInit, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuizService, Question } from '../../services/quiz.service';
// Безопасный импорт конфетти
import * as confetti from 'canvas-confetti';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent implements OnInit {
  @Input() score: number = 0;
  @Input() startIndex: number = 0;
  @Output() scoreUpdated = new EventEmitter<number>();
  @Output() quizCompleted = new EventEmitter<string>();

  @ViewChild('cinemaVideo') cinemaVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('projectorAudio') projectorAudio!: ElementRef<HTMLAudioElement>;

  questions: Question[] = [];
  currentIndex = 0;
  currentQuestion!: Question;
  
  textAnswer: string = '';
  customAlert: string | null = null;
  shakeCard = false;
  projectorActive = false;
  answered = false;
  successCoords: { x: number, y: number } | null = null;

  constructor(private quizService: QuizService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.questions = this.quizService.getQuestions();
    this.currentIndex = this.startIndex;
    this.loadQuestion();
  }

  loadQuestion() {
    this.currentQuestion = this.questions[this.currentIndex];
    this.textAnswer = '';
    this.answered = false; 
    this.customAlert = null;
    
    this.cdr.detectChanges(); 
    
    if (this.currentQuestion.videoSrc) {
      setTimeout(() => this.startProjector(), 300);
    }
  }

  startProjector() {
    this.projectorActive = true;
    this.cdr.detectChanges();

    if (this.projectorAudio?.nativeElement) {
      this.projectorAudio.nativeElement.volume = 0.5;
      this.projectorAudio.nativeElement.currentTime = 0;
      this.projectorAudio.nativeElement.play().catch(() => {});
    }
    
    setTimeout(() => {
      if (this.cinemaVideo?.nativeElement) {
        this.cinemaVideo.nativeElement.currentTime = 0;
        this.cinemaVideo.nativeElement.play().catch(() => {});
      }
    }, 1000);
  }

  onVideoEnded() {
    if (this.projectorActive) {
      this.projectorActive = false;
      this.cdr.detectChanges();
    }

    if (this.projectorAudio?.nativeElement) {
      let vol = this.projectorAudio.nativeElement.volume;
      const fade = setInterval(() => {
        if (vol > 0.05) { vol -= 0.05; this.projectorAudio.nativeElement.volume = vol; } 
        else { clearInterval(fade); this.projectorAudio.nativeElement.pause(); }
      }, 100);
    }
  }

  handleAnswer(optionId: string, event: MouseEvent) {
    if (this.answered) return;
    this.answered = true;
    this.cdr.detectChanges();

    const selectedOption = this.currentQuestion.options?.find(o => o.id === optionId);
    const selectedText = selectedOption ? selectedOption.text : '';

    if (this.currentQuestion.specialAlertMode) {
      if (optionId === 'd') {
        this.triggerSuccess(event.clientX, event.clientY);
      } else {
        this.customAlert = `Не просто "${selectedText}", а ОБОЖАААЮ! ❤️`;
        this.successCoords = { x: event.clientX, y: event.clientY };
        this.cdr.detectChanges();
      }
      return;
    }

    if (this.currentQuestion.correctIds.includes(optionId)) {
      this.triggerSuccess(event.clientX, event.clientY);
    } else {
      if (this.currentQuestion.wrongMessage) {
        this.customAlert = this.currentQuestion.wrongMessage;
        this.cdr.detectChanges();
      } else {
        this.triggerFail();
      }
    }
  }

  handleTextAnswer(event?: any) {
    if (this.answered) return;
    const val = this.textAnswer.toLowerCase().replace(/[.,?!]/g, '').trim();
    if (!val) return;

    this.answered = true;
    this.cdr.detectChanges();

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (event && event.clientX) { x = event.clientX; y = event.clientY; }

    if (this.currentQuestion.correctIds.length === 0 || 
        this.currentQuestion.correctIds.some(ans => val.includes(ans.toLowerCase()))) {
      this.triggerSuccess(x, y);
    } else {
      this.triggerFail();
    }
  }

  triggerSuccess(x: number, y: number) {
    try {
      const fire = (confetti as any).default || confetti;
      if (typeof fire === 'function') {
        fire({ particleCount: 100, spread: 70, origin: { x: x / window.innerWidth, y: y / window.innerHeight }, colors: ['#ff4d6d', '#ffffff'] });
      }
    } catch (e) { console.error(e); }

    this.scoreUpdated.emit(this.score + 10);
    setTimeout(() => this.nextQuestion(), 1200);
  }

  triggerFail() {
    this.shakeCard = true;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.shakeCard = false;
      this.cdr.detectChanges();
    }, 500);
    
    setTimeout(() => this.nextQuestion(), 1200);
  }

  alertUnderstood() {
    this.customAlert = null;
    this.cdr.detectChanges();
    
    if (this.successCoords) {
      this.triggerSuccess(this.successCoords.x, this.successCoords.y);
      this.successCoords = null;
    } else {
      this.triggerFail();
    }
  }

  nextQuestion() {
    this.projectorActive = false;
    if (this.cinemaVideo?.nativeElement) this.cinemaVideo.nativeElement.pause();
    if (this.projectorAudio?.nativeElement) this.projectorAudio.nativeElement.pause();

    if (this.currentIndex === 9) {
      this.quizCompleted.emit('minigame');
    } else if (this.currentIndex >= this.questions.length - 1) {
      
      if (this.score < 100) {
        this.quizCompleted.emit('kisses');
      } else {
        this.quizCompleted.emit('envelope');
      }
      
    } else {
      this.currentIndex++;
      this.loadQuestion();
    }
  }
}