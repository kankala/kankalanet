import React from 'react'
import { OperationsDemo } from './simulation/OperationsDemo'

const email = 'kankala86@gmail.com'
const inquiryUrl = `mailto:${email}?subject=${encodeURIComponent('[Kankala Tech] 서버 운영 상담')}`
const portfolioUrl = 'https://portfolio.kankala.net/'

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
  { value: '변경 기록', label: '작업 결과와 후속 점검 항목 공유' },
  { value: '범위 협의', label: '일회성 작업 또는 정기 관리' },
]

const services = [
  {
    title: '서버 점검·정기 관리',
    text: 'Linux 서버와 클라우드의 자원 사용량, 디스크, 서비스 상태를 점검합니다. 필요한 업데이트와 작업 일정을 정리합니다.',
  },
  {
    title: '배포·이전·인프라 구성',
    text: 'Docker 기반 서비스 배포와 서버 이전을 돕습니다. Nginx, 도메인, HTTPS 설정부터 서비스 전환 후 확인까지 맡습니다.',
  },
  {
    title: '모니터링·백업·장애 분석',
    text: '서비스 상태를 확인할 지표와 알림을 구성하고 백업·복구 절차를 점검합니다. 장애가 발생하면 로그와 지표를 바탕으로 원인을 좁힙니다.',
  },
]

const approachSteps = [
  {
    number: '01',
    title: '현재 운영 상황을 확인합니다.',
    text: '서버 환경, 문제가 생기는 시점, 서비스 중단이 가능한 시간을 먼저 파악합니다.',
  },
  {
    number: '02',
    title: '작업 범위와 일정을 합의합니다.',
    text: '우선순위와 필요한 권한, 변경 시 영향, 되돌리는 방법을 정리합니다. 정기 관리가 필요하면 점검 주기와 대응 범위도 협의합니다.',
  },
  {
    number: '03',
    title: '작업하고, 결과를 확인합니다.',
    text: '합의한 범위에서 작업한 뒤 서비스가 정상 동작하는지 확인합니다. 변경 사항과 이후 확인할 항목을 공유합니다.',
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
        <a className="brand" href="/" aria-label="Kankala Tech 홈">
          Kankala Tech
        </a>
        <nav aria-label="주요 링크">
          <a href="#services">서비스</a>
          <a href="#approach">진행 방식</a>
          <a href={portfolioUrl}>경력</a>
          <a href="#contact">문의</a>
        </nav>
        <a className="header-cta" href="#contact">
          운영 상담 <ArrowIcon />
        </a>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="intro" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">Kankala Tech · 서버 운영 및 인프라 관리</p>
            <h1 id="hero-title">서버 운영, 필요한 만큼 맡기세요.</h1>
            <p className="hero__summary">
              소규모 팀과 사업자의 서버 운영을 지원합니다. 서버 점검부터 배포·이전, 모니터링과 백업까지, 필요한 작업 범위를 협의해 진행합니다.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#contact">
                서버 운영 상담 <ArrowIcon />
              </a>
              <a className="button button--ghost" href="#services">
                서비스 범위 보기
              </a>
            </div>
          </div>
          <OperationsDemo />
        </section>

        <section className="trust-strip" aria-label="핵심 신뢰 지표">
          {trustSignals.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section className="principles" id="services" aria-labelledby="services-title">
          <div className="principles__heading">
            <p className="section-index">01 / SERVICES</p>
            <h2 id="services-title">어떤 일을<br />맡길 수 있나요?</h2>
          </div>
          <div className="principle-grid">
            {services.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="approach" id="approach" aria-labelledby="approach-title">
          <div className="approach__heading">
            <p className="section-index">02 / APPROACH</p>
            <h2 id="approach-title">상담부터 작업까지<br /><em>이렇게 진행합니다.</em></h2>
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

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact__heading">
            <p className="section-index">03 / CONTACT</p>
            <h2 id="contact-title">지금 가장 부담되는<br />서버 운영 일을 알려주세요.</h2>
            <p className="contact__intro">
              서버 환경(Linux·AWS·NAS 등), 필요한 작업, 희망 일정을 이메일로 알려주세요. 처음 문의할 때는 비밀번호나 접속 키를 보내지 않아도 됩니다.
            </p>
          </div>
          <a className="contact-link" href={inquiryUrl}>
            {email} <ArrowIcon />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="brand" href="/">
            <CircuitMark aria-hidden="true" />
            <span>Kankala Tech</span>
          </a>
          <p>소규모 팀과 사업자를 위한 서버 운영·인프라 관리.</p>
        </div>
        <nav className="footer-links" aria-label="사이트 링크">
          <a href="#services">서비스</a>
          <a href="#approach">진행 방식</a>
          <a href={portfolioUrl}>경력</a>
          <a href={inquiryUrl}>이메일</a>
        </nav>
        <div className="footer-divider" />
        <small>© 2026 Kankala Tech. All rights reserved.</small>
      </footer>

      <a className="mobile-contact" href="#contact">
        서버 운영 상담 <ArrowIcon />
      </a>
    </div>
  )
}

export default App
