import React, { useEffect, useRef, useState } from 'react'

type Sample = (mode: number, elapsedMS: number) => number

type GoRuntime = {
  importObject: WebAssembly.Imports
  run(instance: WebAssembly.Instance): Promise<void>
}

let simulation: Promise<Sample> | undefined

function loadSimulation() {
  simulation ??= (async () => {
    const { default: wasmUrl } = await import('./operations.wasm?url')
    await import('./wasm_exec.js')
    const { Go } = globalThis as typeof globalThis & { Go: new () => GoRuntime }
    const go = new Go()
    const response = await fetch(wasmUrl)
    if (!response.ok) throw new Error('Simulation asset is unavailable.')

    const { instance } = await WebAssembly.instantiate(await response.arrayBuffer(), go.importObject)
    void go.run(instance)
    return instance.exports.sample as Sample
  })().catch((error) => {
    simulation = undefined
    throw error
  })

  return simulation
}

const routes = [
  'M56 108H222Q252 108 252 78T282 48H396',
  'M56 108H222Q252 108 252 137T282 166H396',
  'M396 48Q413 48 413 78V103',
] as const

const scenarios = {
  deploy: {
    mode: 1,
    label: '배포 보기',
    stages: [
      { path: 0, text: '기존 인스턴스가 요청을 처리합니다.' },
      { path: 1, text: '새 버전을 올리고 상태를 확인합니다.' },
      { path: 1, text: '상태 확인이 끝난 새 버전으로 요청을 전환합니다.' },
      { path: 1, text: '배포 완료 · 새 버전이 요청을 처리합니다.' },
    ],
  },
  incident: {
    mode: 2,
    label: '장애 대응 보기',
    stages: [
      { path: 0, text: '기본 인스턴스가 요청을 처리합니다.' },
      { path: 2, text: '기본 인스턴스의 이상을 감지하고 알림을 보냅니다.' },
      { path: 1, text: '요청을 대기 인스턴스로 우회합니다.' },
      { path: 1, text: '우회 완료 · 대기 인스턴스가 요청을 처리합니다.' },
    ],
  },
} as const

type Scenario = keyof typeof scenarios

export function OperationsDemo() {
  const [run, setRun] = useState<{ scenario: Scenario }>()
  const [stage, setStage] = useState(-1)
  const [staticResult, setStaticResult] = useState(false)
  const paths = useRef<(SVGPathElement | null)[]>([])
  const signal = useRef<SVGCircleElement>(null)
  const current = run && scenarios[run.scenario]
  const currentStage = current?.stages[stage]
  const failed = run?.scenario === 'incident' && stage >= 1

  useEffect(() => {
    if (!current) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let reduced = motion.matches
    let animation = 0

    const showResult = () => {
      cancelAnimationFrame(animation)
      signal.current?.setAttribute('visibility', 'hidden')
      setStage(3)
    }

    const stopMotion = () => {
      if (!motion.matches) return
      reduced = true
      showResult()
    }

    motion.addEventListener('change', stopMotion)

    if (reduced) {
      showResult()
    } else {
      void loadSimulation().then((sample) => {
        if (cancelled || reduced) return
        const start = performance.now()
        const pathLengths = paths.current.map((path) => path?.getTotalLength() ?? 0)
        let lastStage = -1

        const draw = (now: number) => {
          const sampleValue = sample(current.mode, Math.floor(now - start))
          const step = Math.floor(sampleValue / 1001)
          if (step === 3) {
            showResult()
            return
          }

          if (step !== lastStage) {
            lastStage = step
            setStage(step)
          }

          const route = current.stages[step].path
          const path = paths.current[route]
          if (path && signal.current) {
            const progress = (sampleValue % 1001) / 1000
            const point = path.getPointAtLength(pathLengths[route] * progress)
            signal.current.setAttribute('cx', String(point.x))
            signal.current.setAttribute('cy', String(point.y))
            signal.current.setAttribute('visibility', 'visible')
          }
          animation = requestAnimationFrame(draw)
        }

        animation = requestAnimationFrame(draw)
      }).catch(() => {
        if (cancelled) return
        setStaticResult(true)
        showResult()
      })
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(animation)
      motion.removeEventListener('change', stopMotion)
    }
  }, [current, run])

  return (
    <aside className="ops-demo" aria-labelledby="operations-title">
      <div className="ops-demo__heading">
        <h2 id="operations-title">인프라 운영 맵</h2>
        <span>시뮬레이션</span>
      </div>
      <svg className="ops-demo__map" viewBox="0 0 460 216" aria-hidden="true">
        {routes.map((route, index) => (
          <path
            key={route}
            ref={(element) => { paths.current[index] = element }}
            d={route}
            className={currentStage?.path === index ? 'ops-demo__route is-active' : 'ops-demo__route'}
          />
        ))}
        {!run && <path className="ops-demo__idle" d={routes[0]} pathLength="100" />}
        <g className="ops-demo__node">
          <rect x="12" y="91" width="88" height="34" rx="8" />
          <text x="56" y="108">요청</text>
        </g>
        <g className="ops-demo__node">
          <rect x="128" y="91" width="94" height="34" rx="8" />
          <text x="175" y="108">Nginx</text>
        </g>
        <g className={`ops-demo__node${failed ? ' has-alert' : ''}`}>
          <rect x="282" y="31" width="114" height="34" rx="8" />
          <text x="339" y="48">{failed ? '기본 앱 · 장애' : '기본 앱'}</text>
        </g>
        <g className={`ops-demo__node${currentStage?.path === 1 ? ' is-active' : ''}`}>
          <rect x="282" y="149" width="114" height="34" rx="8" />
          <text x="339" y="166">{run?.scenario === 'deploy' ? '새 버전' : '대기 앱'}</text>
        </g>
        <g className={`ops-demo__node${currentStage?.path === 2 ? ' has-alert' : ''}`}>
          <rect x="368" y="91" width="90" height="34" rx="8" />
          <text x="413" y="108">모니터링</text>
        </g>
        <circle ref={signal} className="ops-demo__signal" r="4" visibility="hidden" />
      </svg>
      <p className="ops-demo__status" role="status">
        {staticResult
          ? `정적 보기 · ${currentStage?.text}`
          : currentStage?.text ?? (run ? '시뮬레이션을 준비하고 있습니다.' : '배포나 장애 상황에서 요청 경로가 어떻게 바뀌는지 확인하세요.')}
      </p>
      <div className="ops-demo__actions" aria-label="시뮬레이션 선택">
        {(Object.keys(scenarios) as Scenario[]).map((scenario) => (
          <button
            type="button"
            key={scenario}
            aria-pressed={run?.scenario === scenario}
            onClick={() => {
              signal.current?.setAttribute('visibility', 'hidden')
              setStaticResult(false)
              setStage(-1)
              setRun({ scenario })
            }}
          >
            {scenarios[scenario].label}
          </button>
        ))}
      </div>
    </aside>
  )
}
