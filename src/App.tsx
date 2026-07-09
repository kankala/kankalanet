import './App.css'
import CircuitMark from './assets/circuit-mark.svg?react'

const email = 'kankala86@gmail.com'

const trustSignals = [
  { value: '12년', label: '개발 및 운영 경험' },
  { value: 'End-to-end', label: '구현부터 배포까지' },
  { value: 'Ops-aware', label: '운영을 고려한 개발' },
]

const principles = [
  {
    title: '범위를 명확히 정리합니다.',
    text: '요구사항과 운영 조건을 먼저 정리해 불필요한 시행착오를 줄입니다.',
  },
  {
    title: '운영 가능한 형태로 만듭니다.',
    text: '배포, 장애 대응, 유지보수까지 고려해 실제로 오래 쓸 수 있는 구조를 지향합니다.',
  },
  {
    title: '차분하게 소통합니다.',
    text: '상황을 과장하지 않고 가능한 선택지와 리스크를 분명하게 공유합니다.',
  },
]

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="박민재 홈페이지 홈">
          박민재
        </a>
        <nav aria-label="주요 링크">
          <a href="#intro">소개</a>
          <a href="#principles">기준</a>
          <a href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
            포트폴리오
          </a>
          <a href="#contact">연락</a>
        </nav>
      </header>

      <section className="hero" id="intro" aria-labelledby="hero-title">
        <div className="hero__content">
          <p className="eyebrow">Full-stack / Golang / Operations</p>
          <h1 id="hero-title">운영 가능한 결과물을 차분히 만드는 개발자</h1>
          <p className="hero__summary">
            박민재입니다. 웹 서비스, 백엔드, 인프라 경험을 바탕으로 필요한 범위를 정리하고 안정적으로 실행하는 개발을 지향합니다.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
              상세 포트폴리오 보기
            </a>
            <a className="button button--ghost" href="https://github.com/kankala" rel="noreferrer" target="_blank">
              GitHub
            </a>
          </div>
        </div>
        <aside className="hero__visual" aria-label="핵심 역량 요약">
          <CircuitMark aria-hidden="true" />
          <span>Reliable Delivery</span>
          <strong>Build, deploy, and keep it running.</strong>
        </aside>
      </section>

      <section className="trust-strip" aria-label="핵심 신뢰 지표">
        {trustSignals.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="section section--principles" id="principles" aria-labelledby="principles-title">
        <div className="section__heading">
          <p className="eyebrow">Working Principles</p>
          <h2 id="principles-title">함께 일할 때 중요하게 보는 기준</h2>
        </div>
        <div className="principle-grid">
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">필요한 일을 차분히 정리하고, 운영 가능한 형태로 연결하겠습니다.</h2>
        <a href={`mailto:${email}`}>{email}</a>
      </section>
    </main>
  )
}

export default App
