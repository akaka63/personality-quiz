import React, { useEffect, useRef, useState } from 'react';
import { Field } from './ui.jsx';

const traits=[
  {name:'外向性',type:'交流を楽しむタイプ',feature:'人と話したり、場を盛り上げたりすることが活力になりやすい傾向です。',advice:'新しい活動を始めるときは、友人や仲間を誘うと楽しみながら続けやすくなります。',items:['初対面の人にも自分から話しかける。','大勢で過ごすと元気が出る。','会話の場で発言することが多い。','休日は人と会う予定を入れたい。']},
  {name:'協調性',type:'歩調を合わせるタイプ',feature:'相手の立場を想像し、みんなが納得できる点を見つけることを好む傾向です。',advice:'自分の希望も早めに伝えると、相手と無理なく調整しやすくなります。',items:['意見が違う人の理由も知りたい。','困っている人がいたら力になりたい。','チーム全体の納得感を大切にする。','衝突が起きたら共通点を探す。']},
  {name:'計画性',type:'段取りを整えるタイプ',feature:'予定を整理し、決めたことを着実に進める傾向です。',advice:'予定に余白を入れておくと、途中の変更にも対応しやすくなります。',items:['締切より前に終えられるように段取りを立てる。','持ち物やメモを整理するのが好きだ。','大きな作業は小さな手順に分ける。','やると決めたことは最後まで取り組む。']},
  {name:'安定性',type:'落ち着いて対処するタイプ',feature:'予定外の出来事があっても、気持ちを切り替えて対応しやすい傾向です。',advice:'落ち着いているときに考えた対処法を、忙しい日のために覚えておくと役立ちます。',items:['急な変更にも落ち着いて対処できる。','小さな失敗から気持ちを切り替えられる。','初めての場面でも慌てにくい。','予定が立て込んでも、優先順位を考えられる。']},
  {name:'好奇心',type:'新しいことを試すタイプ',feature:'未知の話題や新しいやり方に興味を持ち、自分で試したくなる傾向です。',advice:'気になることから一つ選び、短時間で試せる形にすると発見を深めやすくなります。',items:['普段と違うやり方を試すのが好きだ。','知らない分野の本や動画を探すことがある。','新しい料理や場所を試してみたい。','問題には別の答えもあるかもしれないと考える。']}
];
const questions=Array.from({length:4},(_,i)=>traits.map((t,trait)=>({text:t.items[i],trait}))).flat();
const choices=['まったく当てはまらない','あまり当てはまらない','どちらともいえない','やや当てはまる','とても当てはまる'];

function RadarChart({ scores }) {
  const point = (i, radius) => [185 + Math.sin(i * 2 * Math.PI / 5) * radius, 147 - Math.cos(i * 2 * Math.PI / 5) * radius];
  return <svg className="chart result-chart" viewBox="0 0 370 290" role="img" aria-label="性格傾向のレーダーチャート">
    {[20, 40, 60, 80, 100].map(radius => <polygon key={radius} points={traits.map((_, i) => point(i, radius).join(',')).join(' ')} fill="none" stroke="#414654" />)}
    {traits.map(({ name }, i) => {
      const [x, y] = point(i, 100);
      return <line key={name} x1="185" y1="147" x2={x} y2={y} stroke="#414654" />;
    })}
    <polygon points={scores.map((score, i) => point(i, score).join(',')).join(' ')} fill="#ba86e970" stroke="#e4bbff" strokeWidth="2.5" />
    {traits.map(({ name }, i) => {
      const [x, y] = point(i, 124);
      return <text key={name} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="14" fill="#e2e4ef">{name}</text>;
    })}
  </svg>;
}

export function Personality() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const heading = useRef(null);
  const shouldFocus = useRef(false);
  useEffect(() => {
    if (shouldFocus.current) heading.current?.focus({ preventScroll: true });
    shouldFocus.current = false;
  }, [step]);

  function goTo(index) {
    shouldFocus.current = true;
    setStep(index);
  }

  if (step < questions.length) {
    return <section className="panel narrow stack quiz">
      <p className="muted">娯楽用の診断</p>
      <Field label={'質問 ' + (step + 1) + ' / ' + questions.length}><progress max={questions.length} value={step} /></Field>
      <h2 className="question" ref={heading} tabIndex={-1}>{questions[step].text}</h2>
      <div className="answers">{choices.map((choice, i) =>
        <button key={choice} aria-pressed={answers[step] === i + 1} onClick={() => {
          const next = [...answers];
          next[step] = i + 1;
          setAnswers(next);
          goTo(step + 1);
        }}><span className="answer-number">{i + 1}</span>{choice}</button>
      )}</div>
      <button disabled={step === 0} onClick={() => goTo(step - 1)}>前の質問</button>
    </section>;
  }

  const totals = traits.map(() => 0);
  questions.forEach(({ trait }, i) => totals[trait] += answers[i]);
  const scores = totals.map(total => Math.round((total - 4) / 16 * 100));
  const highest = traits.filter((_, i) => scores[i] === Math.max(...scores));
  return <section className="panel narrow stack">
    <h2 ref={heading} tabIndex={-1}>診断結果</h2><RadarChart scores={scores} />
    <div className="trait-directory">
      {traits.map((trait, index) => <details key={trait.name}>
        <summary><span>{trait.name}</span><strong>{scores[index]} / 100</strong></summary>
        <meter min={0} max={100} value={scores[index]} aria-label={trait.name} />
        <p>{trait.feature}</p>
        <p>{trait.advice}</p>
      </details>)}
    </div>
    {highest.map(({ name, type, feature, advice }) => <div key={name}><h3>{type}</h3><p>{feature}</p><p>{advice}</p></div>)}
    <div className="row">
      <button onClick={() => goTo(step - 1)}>前の質問</button>
      <button className="primary" onClick={() => { setAnswers([]); goTo(0); }}>再診断</button>
    </div>
  </section>;
}
