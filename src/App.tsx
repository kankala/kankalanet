import './App.css'
import CircuitMark from './assets/circuit-mark.svg?react'

const skillGroups = [
  {
    title: 'Backend',
    items: ['Golang', 'Node.js', 'gRPC-Web', 'REST API', 'PostgreSQL'],
  },
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'Angular', 'Vite', 'SPA'],
  },
  {
    title: 'Infra / DevOps',
    items: ['Docker', 'Kubernetes', 'AWS', 'Nginx', 'Prometheus', 'Grafana'],
  },
  {
    title: 'Industrial / Desktop',
    items: ['MQTT', 'Modbus', 'Win32 API', '장비 연동', '현장 운영'],
  },
]

const projects = [
  '수력 검침 시스템 end-to-end 구축',
  '자동차 검사기기 제어 및 운영 소프트웨어',
  '해외 솔루션 현지화와 운영 자동화',
  '광선로 절체 모니터링 시스템',
  'DID 광고 솔루션과 콘텐츠 관리',
  'ERP / 통신판매 시스템 개발 및 유지보수',
]

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__content">
          <p className="eyebrow">AI-assisted full-stack engineering</p>
          <h1 id="hero-title">개발 공수를 줄이고 운영까지 책임지는 Golang 풀스택 개발자</h1>
          <p className="hero__summary">
            박민재입니다. 12년 동안 웹, 인프라, 산업 장비, DevOps 영역을 넘나들며 1인 총괄 개발자로 제품을 설계하고 배포해 왔습니다.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="mailto:kankala86@gmail.com">
              이메일 문의
            </a>
            <a className="button button--ghost" href="https://github.com/kankala" rel="noreferrer" target="_blank">
              GitHub 보기
            </a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <CircuitMark />
          <span>Golang</span>
          <strong>React / Infra / Industrial</strong>
        </div>
      </section>

      <section className="section section--grid" aria-labelledby="value-title">
        <div>
          <p className="eyebrow">Core value</p>
          <h2 id="value-title">기획 이후의 모든 실행을 빠르게 연결합니다.</h2>
        </div>
        <div className="value-grid">
          <article>
            <span>01</span>
            <h3>1인 총괄 개발</h3>
            <p>요구사항 정리부터 백엔드, 프론트엔드, 배포, 운영 자동화까지 한 흐름으로 처리합니다.</p>
          </article>
          <article>
            <span>02</span>
            <h3>AI 활용 생산성</h3>
            <p>검증 가능한 범위에서 AI를 개발 파이프라인에 적용해 반복 작업과 탐색 비용을 줄입니다.</p>
          </article>
          <article>
            <span>03</span>
            <h3>현장형 문제 해결</h3>
            <p>산업 프로토콜, 장비 연동, 모니터링 경험을 바탕으로 실제 운영 환경의 제약을 반영합니다.</p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">서비스와 현장을 함께 보는 기술 스택</h2>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--split" aria-labelledby="experience-title">
        <div>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">12년간 제품 개발과 운영의 빈틈을 메워 왔습니다.</h2>
        </div>
        <p>
          Golang 기반 서버, React/Angular 프론트엔드, Docker/Kubernetes 운영, Nginx와 모니터링 구성까지 서비스 생애주기의 여러 층을 직접 다뤘습니다. 산업 장비와 웹 시스템을 함께 경험해 안정성, 배포 가능성, 유지보수성을 우선합니다.
        </p>
      </section>

      <section className="section" aria-labelledby="projects-title">
        <p className="eyebrow">Projects</p>
        <h2 id="projects-title">대표 프로젝트</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project}>
              <span aria-hidden="true">/</span>
              <h3>{project}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">작게 시작해도, 운영 가능한 결과물까지 연결합니다.</h2>
        <a href="mailto:kankala86@gmail.com">kankala86@gmail.com</a>
      </section>
    </main>
  )
}

export default App
