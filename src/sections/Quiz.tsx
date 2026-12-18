import { useState } from 'preact/hooks';
import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Badge, Bar, Header, Panel } from '../components/ui';
import { Icon } from '../components/Icon';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { saveQuizResult } from '../core/storage';
import type { Question } from '../core/schema';
import { t } from '../i18n/en';

type Level = 'easy' | 'medium' | 'hard' | 'mixed';
const LEVELS: Level[] = ['easy', 'medium', 'hard', 'mixed'];
const ROUND = 10;

interface Round {
  level: Level;
  questions: { q: Question; options: string[]; answer: number }[];
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function Quiz() {
  const { data, progress } = useSaga();
  const { saga, quiz } = data;
  const spoilers = !!progress.spoilers;
  const [round, setRound] = useState<Round | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState<{ record: boolean } | null>(null);

  const pool = (level: Level) => quiz.filter((q) => (level === 'mixed' || q.difficulty === level) && (spoilers || !q.spoiler));

  function start(level: Level) {
    const questions = shuffle(pool(level))
      .slice(0, ROUND)
      .map((q) => {
        const order = shuffle(q.options.map((_, k) => k));
        return { q, options: order.map((k) => q.options[k]), answer: order.indexOf(q.answer) };
      });
    setRound({ level, questions });
    setI(0);
    setPicked(null);
    setScore(0);
    setDone(null);
  }

  function pick(k: number) {
    if (picked !== null || !round) return;
    setPicked(k);
    if (k === round.questions[i].answer) setScore(score + 1);
  }

  function next() {
    if (!round) return;
    if (i + 1 < round.questions.length) {
      setI(i + 1);
      setPicked(null);
    } else {
      setDone({ record: saveQuizResult(saga.id, round.level, score, round.questions.length) });
    }
  }

  // ---- Elegir nivel ----
  if (!round) {
    return (
      <main class="page">
        <Header title={t.quiz.title} back={`/${saga.id}`} right={<Icon name="trophy" />} />
        <p class="dim">{t.quiz.intro}</p>
        <div class="list">
          {LEVELS.map((level) => {
            const rec = progress.quiz[level];
            const n = pool(level).length;
            return (
              <button class="panel quiz-level" disabled={n < 1} onClick={() => start(level)}>
                <span class="quiz-level-text">
                  <span class="quiz-level-name">{t.quiz.levels[level]}</span>
                  <span class="dim small-note">{t.quiz.levelHint[level]}</span>
                </span>
                <span class="quiz-level-rec mono">
                  {rec ? (
                    <>
                      <span class="dim">{t.quiz.record}</span> {rec.correct}/{rec.total}
                    </>
                  ) : (
                    <span class="dim">{n ? t.quiz.noRecord : t.quiz.notEnough}</span>
                  )}
                </span>
                <Icon name="chevron" size={18} class="row-link-chevron" />
              </button>
            );
          })}
        </div>
        <div class="tree-toolbar">
          <p class="dim small-note">{t.quiz.spoilersNote}</p>
          <SpoilerToggle sagaId={saga.id} on={spoilers} />
        </div>
      </main>
    );
  }

  // ---- Resultado ----
  if (done) {
    const total = round.questions.length;
    return (
      <main class="page">
        <Header title={t.quiz.title} back={`/${saga.id}`} right={<Icon name="trophy" />} />
        <Panel class="quiz-result">
          <Badge tone="amber">{t.quiz.levels[round.level]}</Badge>
          <p class="quiz-score">{t.quiz.result(score, total)}</p>
          <Bar value={score / total} />
          {done.record && <p class="quiz-record amber">★ {t.quiz.newRecord}</p>}
        </Panel>
        <div class="btn-row">
          <button class="btn btn-primary" onClick={() => start(round.level)}>
            {t.quiz.playAgain}
          </button>
          <button class="btn btn-ghost" onClick={() => setRound(null)}>
            {t.quiz.changeLevel}
          </button>
        </div>
      </main>
    );
  }

  // ---- Pregunta ----
  const cur = round.questions[i];
  const answered = picked !== null;
  const right = picked === cur.answer;
  const related = (cur.q.related ?? [])
    .map((id) => {
      const w = data.worksById.get(id);
      if (w) return { href: `/${saga.id}/works/${id}`, label: w.title };
      const c = data.charactersById.get(id);
      if (c) return { href: `/${saga.id}/characters/${id}`, label: c.name };
      return null;
    })
    .filter((x) => !!x);

  return (
    <main class="page">
      <Header title={t.quiz.title} back={`/${saga.id}`} right={<Icon name="trophy" />} />
      <Panel class="quiz-card">
        <div class="quiz-head">
          <span>{t.quiz.questionOf(i + 1, round.questions.length)}</span>
          <Badge tone="amber">★ {t.quiz.levels[cur.q.difficulty]}</Badge>
        </div>
        <h2 class="quiz-question">{cur.q.question}</h2>
        <div class="quiz-options" role="radiogroup">
          {cur.options.map((o, k) => {
            const state = !answered ? '' : k === cur.answer ? 'is-right' : k === picked ? 'is-wrong' : 'is-dim';
            return (
              <button class={`quiz-option ${state}`} role="radio" aria-checked={picked === k} disabled={answered} onClick={() => pick(k)}>
                <span>{o}</span>
                {answered && k === cur.answer && <Icon name="check" size={20} />}
              </button>
            );
          })}
        </div>
      </Panel>

      {answered && (
        <Panel class={`quiz-feedback ${right ? 'is-right' : 'is-wrong'}`}>
          <p class="quiz-feedback-title">{right ? t.quiz.correct : t.quiz.wrong}</p>
          {!right && <p>{t.quiz.answerWas(cur.options[cur.answer])}</p>}
          {cur.q.explanation && <p class="dim">{cur.q.explanation}</p>}
          {related.length > 0 && (
            <div class="event-links">
              {related.map((r) => (
                <Link href={r!.href} class="tag">
                  {r!.label}
                </Link>
              ))}
            </div>
          )}
        </Panel>
      )}

      <div class="btn-row quiz-actions">
        {answered && (
          <button class="btn btn-primary" onClick={next}>
            {i + 1 < round.questions.length ? t.quiz.next : t.quiz.finish} <Icon name="chevron" size={16} />
          </button>
        )}
        <button class="link-btn" onClick={() => setRound(null)}>
          {t.quiz.quit}
        </button>
      </div>
    </main>
  );
}
