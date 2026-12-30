import React from 'react'

const email = 'kankala86@gmail.com'

function CircuitMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 420" fill="none" width="420" height="420">
      <path d="M80 210C80 138.203 138.203 80 210 80C281.797 80 340 138.203 340 210C340 281.797 281.797 340 210 340" stroke="currentColor" strokeWidth="22" strokeLinecap="round" />
      <path d="M210 130V210L265 265" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 300H210" stroke="currentColor" strokeWidth="22" strokeLinecap="round" />
      <circle cx="80" cy="300" r="18" fill="currentColor" />
      <circle cx="210" cy="340" r="18" fill="currentColor" />
      <circle cx="340" cy="210" r="18" fill="currentColor" />
    </svg>
  )
}

const trustSignals = [
  { value: '12년 6개월', label: '개발 및 운영 경험' },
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

const approachSteps = [
  {
    number: '01',
    title: '범위와 조건을 먼저 맞춥니다.',
    text: '무엇을 만들고, 무엇은 만들지 않을지 — 구체적인 범위와 제약 조건을 정리해 시작합니다.',
  },
  {
    number: '02',
    title: '핵심 경로를 빠르게 검증합니다.',
    text: '복잡한 설계보다 동작하는 최소 구현을 먼저 보여드려, 방향이 맞는지 함께 확인합니다.',
  },
  {
    number: '03',
    title: '운영 관점에서 다듬고 인계합니다.',
    text: '배포, 모니터링, 장애 시나리오까지 문서화해 인계 후에도 안정적으로 유지할 수 있도록 합니다.',
  },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow" viewBox="0 0 24 24">
      <path d="M4 12h15M14 6l6 6-6 6" />
    </svg>
  )
}

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>

      <header className="site-header">
        <a className="brand" href="/" aria-label="박민재 홈페이지 홈">
          박민재
        </a>
        <nav aria-label="주요 링크">
          <a href="#intro">소개</a>
          <a href="#approach">방식</a>
          <a href="#principles">기준</a>
          <a href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
            포트폴리오
          </a>
          <a href="#contact">연락</a>
        </nav>
        <a className="header-cta" href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
          포트폴리오 <ArrowIcon />
        </a>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="intro" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">Full-stack / Go · Java / Operations</p>
            <h1 id="hero-title">운영 가능한 결과물을 차분히 만드는 개발자</h1>
            <p className="hero__summary">
              박민재입니다. Go·Java 기반 백엔드와 웹 개발을 해왔습니다. 금융 서비스 개발부터 운영 시스템의 장애 분석까지, 배포 이후에도 안정적으로 쓰일 수 있는 결과물을 만듭니다.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
                상세 포트폴리오 보기 <ArrowIcon />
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

        <div className="running-line" aria-hidden="true">
          <div>GOLANG · REACT · TYPESCRIPT · DOCKER · KUBERNETES · LINUX · POSTGRES · CLOUD · CI/CD · MONITORING · GOLANG · REACT · TYPESCRIPT · DOCKER · KUBERNETES · LINUX · POSTGRES · CLOUD · CI/CD · MONITORING ·</div>
        </div>

        <section className="approach" id="approach" aria-labelledby="approach-title">
          <div className="approach__heading">
            <p className="section-index">01 / APPROACH</p>
            <p className="kicker">How I work</p>
            <h2 id="approach-title">정리하고 검증하고<br /><em>인계하는 방식.</em></h2>
          </div>
          <ol className="approach-steps">
            {approachSteps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="principles" id="principles" aria-labelledby="principles-title">
          <div className="principles__heading">
            <p className="section-index">02 / PRINCIPLES</p>
            <p className="kicker">Working principles</p>
            <h2 id="principles-title">함께 일할 때<br />중요하게 보는 기준.</h2>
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
          <div className="contact__heading">
            <p className="section-index">03 / CONTACT</p>
            <h2 id="contact-title">필요한 일을 차분히 정리하고,<br />운영 가능한 형태로 연결하겠습니다.</h2>
            <p className="contact__intro">
              프로젝트 의뢰나 협업 문의는 이메일로 부담 없이 보내주세요. 현재 상황과 필요한 범위를 함께 적어주시면 더 빠르게 답변드립니다.
            </p>
          </div>
          <a className="contact-link" href={`mailto:${email}`}>
            {email} <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="brand" href="/">
            <CircuitMark aria-hidden="true" />
            <span>박민재</span>
          </a>
          <p>운영 가능한 결과물을 차분히 만드는 풀스택 개발자.</p>
        </div>
        <nav className="footer-links" aria-label="사이트 링크">
          <a href="#intro">소개</a>
          <a href="#approach">작업 방식</a>
          <a href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">포트폴리오</a>
          <a href="https://github.com/kankala" rel="noreferrer" target="_blank">GitHub</a>
          <a href={`mailto:${email}`}>이메일</a>
        </nav>
        <div className="footer-divider" />
        <small>© 2026 박민재. All rights reserved.</small>
      </footer>

      <a className="mobile-contact" href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
        포트폴리오 보기 <ArrowIcon />
      </a>
    </div>
  )
}

export default App
