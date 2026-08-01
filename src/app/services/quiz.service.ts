import { Injectable } from '@angular/core';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  prompt: string;
  subtitle?: string;
  options: QuestionOption[];
  correctIds: string[];
  freeText?: boolean;
  videoSrc?: string;
  wrongMessage?: string;
  specialAlertMode?: boolean;
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  private questions: Question[] = [
    {
      id: 1,
      prompt: 'После просмотра какого фильма мы впервые поцеловались? 🎬 ',
      options: [
        { id: 'a', text: 'Дюна 2' },
        { id: 'b', text: 'Кунг-фу панда 3' },
        { id: 'c', text: 'Кунг-фу панда 4' },
        { id: 'd', text: 'Вечное сияние чистого разума' }
      ],
      correctIds: ['a'],
      videoSrc: '/photo/video_1.MP4'
    },
    {
      id: 2,
      prompt: 'Продолжи фразу: What does love mean?… 💬',
      options: [],
      subtitle: 'love means...',
      correctIds: ['love means you just you', 'love means you, just you'],
      freeText: true
    },
    {
      id: 3,
      prompt: 'Как я люблю тебя называть? 🥕',
      options: [
        { id: 'a', text: 'моковка' }, { id: 'b', text: 'пупсик' },
        { id: 'c', text: 'жопик' }, { id: 'd', text: 'любимая' }
      ],
      correctIds: ['a', 'b', 'c', 'd']
    },
    {
      id: 4,
      prompt: 'Как ты думаешь, люблю я тебя или нет? ❤️ ',
      options: [
        { id: 'a', text: 'Да' }, { id: 'b', text: 'Естественно' },
        { id: 'c', text: 'Бесспорно' }, { id: 'd', text: 'ОБОЖАЮ' }
      ],
      correctIds: ['a', 'b', 'c', 'd'], 
      specialAlertMode: true,
      videoSrc: '/photo/video_2.MP4'
    },
    {
      id: 5,
      prompt: 'Что я тебе купил в утро, когда ты узнала, что ты не сдала последний экзамен в Китае? 🥺',
      options: [
        { id: 'a', text: 'Миринду' }, { id: 'b', text: 'Банку пива' },
        { id: 'c', text: 'Шоколадки' }, { id: 'd', text: 'Успокоительные' }
      ],
      correctIds: ['a']
    },
    {
      id: 6,
      prompt: 'Какую фразу ты говоришь после наших ссор? 🗣️',
      subtitle: 'Я все еще...',
      options: [],
      correctIds: ['я все еще твоя моковка', 'я всё ещё твоя моковка?'],
      freeText: true
    },
    {
      id: 7,
      prompt: 'Я 10/10, но…. ✍️',
      subtitle: 'Допиши сама — любой твой ответ правильный',
      options: [],
      correctIds: [],
      freeText: true,
      videoSrc: '/photo/video_3.MP4'
    },
    {
      id: 8,
      prompt: 'Что я делаю, когда злюсь? 😤 ',
      options: [
        { id: 'a', text: 'Ухожу в себя' }, { id: 'b', text: 'Кричу' },
        { id: 'c', text: 'Начинаю драться' }, { id: 'd', text: 'Ухожу' }
      ],
      correctIds: ['a']
    },
    {
      id: 9,
      prompt: 'колько фотографий Инстакса с нами у меня есть на данный момент? 📸 ',
      options: [
        { id: 'a', text: '1' }, { id: 'b', text: '2' },
        { id: 'c', text: '3' }, { id: 'd', text: '4' }
      ],
      correctIds: ['a']
    },
    {
      id: 10,
      prompt: 'Где прошло наше первое свидание? 🗺️',
      options: [
        { id: 'a', text: 'Кинотеатр' }, { id: 'b', text: 'Кофейня' },
        { id: 'c', text: 'Бильярдная' }, { id: 'd', text: 'Парк' }
      ],
      correctIds: ['b'],
      videoSrc: '/photo/video_4.MP4'
    },
    {
      id: 11,
      prompt: '1. В какой момент ты впервые поняла, что я тебе не безразличен? 💭',
      subtitle: 'Напиши то, что первым пришло в голову...',
      options: [],
      correctIds: [],
      freeText: true
    },
    {
      id: 12,
      prompt: 'Назови три моих маленьких жеста, которые тебя растопляют 🫠',
      options: [],
      correctIds: [],
      freeText: true
    },
    {
      id: 13,
      prompt: 'Самый трогательный момент связанный со мной в твоей жизни? 🥹',
      subtitle: 'Где мы? Что мы делаем?',
      options: [],
      correctIds: [],
      freeText: true,
      videoSrc: '/photo/video_5.MP4'
    },
    {
      id: 14,
      prompt: 'Какую нашу следующую дату (или маленькое событие) ты ждёшь больше всего? 📅',
      options: [],
      correctIds: [],
      freeText: true
    },
    {
      id: 15,
      prompt: 'Опиши наши отношения одним словом (или предложи свой смайлик 🐱🦕)',
      options: [],
      correctIds: [],
      freeText: true
    }
    
  ];

  getQuestions() { return this.questions; }
}