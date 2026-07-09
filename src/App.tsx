import './App.css'
import CircuitMark from './assets/circuit-mark.svg?react'
const email = 'kankala86@gmail.com'

const skillGroups = [
  {
    title: 'Backend',
    items: ['Golang', 'Node.js', 'REST API', 'gRPC-Web', 'PostgreSQL'],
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
  {
    title: '수력 검침 시스템',
    summary: '데이터 수집, 운영 화면, 배포 환경까지 연결한 현장형 시스템 개발',
  },
  {
    title: '자동차 검사기기',
    summary: '장비 제어와 운영 소프트웨어를 함께 고려한 검사 업무 지원',
  },
  {
    title: '광선로 절체 모니터링',
    summary: '상태 감시, 장애 대응, 운영 가시성을 위한 모니터링 구성',
  },
  {
    title: 'DID 광고 솔루션',
    summary: '콘텐츠 관리와 디바이스 운영 흐름을 포함한 서비스 구축',
  },
  {
    title: 'ERP / 통신판매 시스템',
    summary: '업무 흐름에 맞춘 웹 시스템 개발과 유지보수 경험',
  },
  {
    title: '해외 솔루션 운영',
    summary: '기존 솔루션의 현지화, 운영 자동화, 안정화 작업 수행',
  },
]

const numbers = [
  { value: '12년', label: '개발 및 운영 경험' },
  { value: 'End-to-end', label: '요구사항부터 배포까지' },
  { value: '1인 총괄', label: '웹, 인프라, 현장 시스템 연결' },
]

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="박민재 홈페이지 홈">
          박민재
        </a>
        <nav aria-label="주요 섹션">
          <a href="#value">강점</a>
          <a href="#skills">기술</a>
          <a href="#projects">프로젝트</a>
          <a href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
            포트폴리오
          </a>
          <a href="#contact">문의</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__content">
          <p className="eyebrow">Park Minjae · Full-stack / Golang</p>
          <h1 id="hero-title">서비스가 실제로 운영될 수 있게 끝까지 정리하는 개발자</h1>
          <p className="hero__summary">
            박민재입니다. 웹 서비스, 인프라, 산업 장비 연동을 함께 다루며 요구사항 정리부터 구현, 배포, 운영 안정화까지 이어지는 일을 해왔습니다.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="https://portfolio.kankala.net" rel="noreferrer" target="_blank">
              포트폴리오
            </a>
            <a className="button button--ghost" href="https://github.com/kankala" rel="noreferrer" target="_blank">
              GitHub 보기
            </a>
          </div>
          <dl className="hero__numbers">
            {numbers.map((item) => (
              <div key={item.label}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <CircuitMark />
          <span>Reliable Delivery</span>
          <strong>Web · Infra · Industrial Systems</strong>
        </div>
      </section>

      <section className="section section--grid" id="value" aria-labelledby="value-title">
        <div>
          <p className="eyebrow">Core value</p>
          <h2 id="value-title">화려한 약속보다, 운영 가능한 결과를 우선합니다.</h2>
        </div>
        <div className="value-grid">
          <article>
            <span>01</span>
            <h3>범위를 정리하는 개발</h3>
            <p>필요한 기능과 운영 조건을 먼저 정리하고, 과한 구조보다 유지 가능한 구현을 선택합니다.</p>
          </article>
          <article>
            <span>02</span>
            <h3>검증 가능한 생산성</h3>
            <p>AI와 자동화를 활용하되, 타입체크와 빌드, 운영 확인을 통해 결과물을 검증합니다.</p>
          </article>
          <article>
            <span>03</span>
            <h3>현장을 고려한 운영</h3>
            <p>장비 연동, 네트워크, 배포 환경처럼 서비스 밖의 조건까지 함께 보며 문제를 줄입니다.</p>
          </article>
        </div>
      </section>

      <section className="section" id="skills" aria-labelledby="skills-title">
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">필요한 층을 직접 확인하며 개발합니다.</h2>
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
          <h2 id="experience-title">작은 팀과 제한된 환경에서 실용적인 선택을 해왔습니다.</h2>
        </div>
        <p>
          Golang 기반 서버, React/Angular 프론트엔드, Docker/Kubernetes 운영, Nginx와 모니터링 구성을 직접 다뤘습니다. 산업 장비와 웹 시스템을 함께 경험해 안정성, 배포 가능성, 유지보수성을 우선합니다.
        </p>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <p className="eyebrow">Projects</p>
        <h2 id="projects-title">대표 경험</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <span aria-hidden="true">/</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">필요한 일을 차분히 정리하고, 끝까지 확인하겠습니다.</h2>
        <a href={`mailto:${email}`}>{email}</a>
      </section>
    </main>
  )
}

export default App
