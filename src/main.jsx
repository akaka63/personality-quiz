import React from 'react';
import { createRoot } from 'react-dom/client';
import { Personality } from './app.jsx';
import './style.css';

function App() {
  return <>
    <main className="wrap">
      <header className="apphead">
        <div className="head-controls">
          <span className="icon" aria-hidden="true">◉</span>
          <a className="source-link" href="https://github.com/akaka63/personality-quiz">GitHub</a>
        </div>
        <div><h1>性格診断アプリ</h1><p>20問に答え、5つの性格傾向を見る。</p></div>
      </header>
      <Personality />
    </main>
    <footer className="wrap footer">入力や進行状況はページの再読み込みでリセットされます。</footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
