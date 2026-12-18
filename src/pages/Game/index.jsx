import { Link } from 'react-router-dom';

import styles from './Game.module.css';

function ImplementationLink({ link }) {
  if (link.startsWith('http')) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.linkBtn}
      >
        View Implementation →
      </a>
    );
  }

  if (link !== '#') {
    return (
      <Link to={`/${link}`} className={styles.linkBtn}>
        View Implementation →
      </Link>
    );
  }

  return (
    <span className={styles.linkBtn} aria-disabled="true">
      View Implementation →
    </span>
  );
}

const STATUS_CLASS = {
  Complete: styles.statusComplete,
  'In Progress': styles.statusInProgress,
  Planning: styles.statusPlanning,
};

const DIFFICULTY_CLASS = {
  Beginner: styles.difficultyBeginner,
  Intermediate: styles.difficultyIntermediate,
  Advanced: styles.difficultyAdvanced,
};

const CARD_STATUS_CLASS = {
  Complete: styles.cardStatusComplete,
  'In Progress': styles.cardStatusInProgress,
  Planning: styles.cardStatusPlanning,
};

function Game() {
  // Add your implementations here by editing this array
  const implementations = [
    {
      id: 1,
      title: 'Mock Minesweeper Game',
      description:
        'A fully functional minesweeper implementation with timer, flagging, and win/lose detection. This serves as an example for students.',
      author: 'Example Implementation',
      link: 'mock-game',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 2,
      title: 'Basic Minesweeper',
      description: 'A simple implementation with basic game mechanics',
      author: 'Author Name',
      link: '#',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 3,
      title: 'Advanced Minesweeper',
      description: 'Features timer, high scores, and custom difficulty',
      author: 'Author name',
      link: '#',
      difficulty: 'Intermediate',
      status: 'In Progress',
    },
    {
      id: 4,
      title: 'Minesweeper with Themes',
      description: 'Multiple visual themes and sound effects',
      author: 'Author name',
      link: '#',
      difficulty: 'Advanced',
      status: 'Planning',
    },
    {
      id: 5,
      title: 'Сапер у стилі мультфільмів 1930-х',
      description:
        'React-версія Сапера з таймером, лічильником мін, прапорцями та flood-fill; «гумові» анімації в дусі старих мультфільмів.',
      author: 'Karpova Bohdana',
      link: 'karpova-bohdana',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 6,
      title: 'Звичайний Сапер (Minesweeper)',
      description:
        'React-версія Сапера з звичайним flood-fill відкриттям, таймером, лічильником прапорців та повною підтримкою доступності й клавіатури.',
      author: 'Chernous Valerii',
      link: 'chernous-valerii',
    },
    {
      id: 7,
      title: 'React Minesweeper 90-s style',
      description: 'Рефакторинг класичного Сапера з використанням React-компонентів, управління станом та CSS Modules.',
      author: 'Linkov Oleksandr',
      link: 'linkov-oleksandr',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 8,
      title: 'Minesweeper React',
      description: 'React-версія Сапера з компонентизацією, таймером, лічильником прапорців, підтриманням доступності (ARIA) та клавіатурними скороченнями (клавіша F).',
      author: 'Kovtun Oleksandra',
      link: 'kovtun-oleksandra',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 9,
      title: 'SUPER MEGA Minesweeper',
      description: 'React-версія Сапера з таймером, лічильником прапорців та крутою назвою.',
      author: 'Ostapenko Rodion',
      link: 'ostapenko-rodion',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 20,
      title: 'Класичний Сапер (Minesweeper)',
      description:
        'React-реалізація Сапера з вибором рівня складності, таймером, лічильником прапорців та безпечним першим кліком.',
      author: 'Moshnenko Bohdan',
      link: 'moshnenko-bohdan',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 10,
      title: 'Minesweeper by Oleksii Khomiakov',
      description: 'A React implementation with component architecture, modular CSS, and state management.',
      author: 'Oleksii Khomiakov',
      link: 'khomiakov-oleksii',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 11,
      title: 'Класичний Сапер',
      description:
        'Гра Сапер, реалізована на React. Має таймер, лічильник прапорців, безпечний перший клік, автоматичне відкриття порожніх клітинок та визначення перемоги й поразки.',
      author: 'Pogorelets Elizaveta',
      link: 'pogorelets-elizaveta',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 12,
      title: 'Classic Minesweeper',
      description: 'Classic 10x10 Minesweeper with 15 mines, safe first move, flags and timer.',
      author: 'Surmach Volodymyr',
      link: 'surmach-volodymyr',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 13,
      title: '🌸 Pinky Minesweeper 🌸',
      description: 'Adaptive React-version of the Minesweeper game with a timer, mine counter, flags, and using CSS Modules.',
      author: 'Uskova Olexandra',
      link: 'uskova-olexandra',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 14,
      title: '💜 Purple Minesweeper',
      description:
        'Фіолетовий Сапер на React з таймером, лічильником прапорців, автоматичним відкриттям порожніх клітинок та визначенням перемоги й поразки.',
      author: 'Vasylieva Daria',
      link: 'vasylieva-daria',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 15,
      title: 'Pink Skull Minesweeper',
      description:
        'React-версія Сапера в рожево-фіолетовому стилі: черепи замість мін, сердечка-прапорці, безпечний перший хід, flood-fill, таймер і керування з клавіатури (F — прапорець).',
      author: 'Koptiaieva Kateryna',
      link: 'koptiaieva-kateryna',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 16,
      title: ' Pirate Minesweeper',
      description:
        'Сапер у піратському дерев’яному стилі на React: безпечний перший клік зі збереженням прапорців, рекурсивне відкриття порожніх клітинок, таймер, лічильник прапорців та доступне модальне вікно результату.',
      author: 'Sokyrko Albina',
      link: 'sokyrko-albina',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 17,
      title: 'Класичний Сапер 16×16',
      description:
        'React-міграція класичного Сапера 16×16 (40 мін) у ретро-стилі: безпечний перший клік, flood-fill, цифрові лічильники, таймер, підтримка клавіатури (клавіша F) та CSS Modules.',
      author: 'Prokopenko Yevgeniy',
      link: 'prokopenko-yevgeniy',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 18,
      title: 'Viking Minesweeper',
      description:
        'React-версія VIKING Сапера з звичайним flood-fill відкриттям, таймером, лічильником прапорців та повною підтримкою доступності й клавіатури.',
      author: 'Reva Denys',
      link: 'reva-denys',
      status: 'Complete',
      difficulty: 'Beginner'
    },
    {
      id: 19,
      title: 'React Minesweeper',
      description:
        'Minesweeper на React: компонентна архітектура, useReducer, CSS Modules, режим прапорця та таймер.',
      author: 'Trudova Daria',
      link: 'trudova-daria',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 23,
      title: 'Класичний Сапер (Minesweeper)',
      description:
        'React-версія гри Сапер з полем 9×9, 10 мінами, таймером, прапорцями, автоматичним відкриттям порожніх клітинок та перевіркою перемоги й поразки.',
      author: 'Nikolchenko Maria',
      link: 'nikolchenko-maria',
      difficulty: 'Intermediate',
      status: 'Complete',
      },
      {
        id: 21,
        title: 'Класичний Сапер Windows 95/98',
        description:
          'React-версія класичного Сапера у ретро-стилі Windows 95/98 з рекурсивним відкриттям порожніх клітинок (flood-fill), лічильником прапорців, таймером та підтримкою доступності.',
        author: 'Kushnarov Mykhailo',
        link: 'kushnarov-mykhailo',
        difficulty: 'Beginner',
        status: 'Complete',
    },
    {
      id:22,
      title: 'Сапер — Іщук Дмитро',
      description:
        'Класичний Сапер: поле 10×10, 15 мін, таймер, прапорці та автоматичне відкриття порожніх клітинок.',
      author: 'Dmytro Ishchuk',
      link: 'ishchuk-dmytro',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 24,
      title: 'Minesweeper',
      description: 'Класична гра «Сапер» на React із вибором рівня складності, таймером та лічильником мін.',
      author: 'Sofiia Pavlova',
      link: 'pavlova-sofiia',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
  ];

  return (
    <div className={styles.gameContainer}>
      <div className={styles.gameHeader}>
        <h1>Student Implementations</h1>
        <p>Browse student minesweeper implementations</p>
        <div className={styles.instructions}>
          <p>
            <strong>To add implementations:</strong> Edit the implementations
            array in the code
          </p>
        </div>
      </div>

      <div className={styles.implementationsList}>
        {implementations.map((impl) => (
          <div
            key={impl.id}
            data-spot
            className={[
              styles.implementationCard,
              CARD_STATUS_CLASS[impl.status],
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className={styles.cardHeader}>
              <h3>{impl.title}</h3>
              <div className={styles.badges}>
                <span
                  className={[styles.badge, STATUS_CLASS[impl.status]]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {impl.status}
                </span>
                <span
                  className={[styles.badge, DIFFICULTY_CLASS[impl.difficulty]]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {impl.difficulty}
                </span>
              </div>
            </div>
            <p className={styles.author}>by {impl.author}</p>
            <p className={styles.description}>{impl.description}</p>
            <div className={styles.cardActions}>
              <ImplementationLink link={impl.link} />
            </div>
          </div>
        ))}
      </div>

      {implementations.length === 0 && (
        <div className={styles.emptyState}>
          <h2>No implementations yet</h2>
          <p>Add implementations by editing the code</p>
        </div>
      )}
    </div>
  );
}

export default Game;
