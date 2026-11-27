import { useEffect, useState } from 'react'
import { Reveal } from './Bits'

const ETAPAS = [
  {
    rotulo: 'Etapa 01 · semana 1',
    titulo: 'A conta está sangrando onde ninguém olhou.',
    texto:
      'Auditoria de conta, rastreamento e página. Você recebe o mapa antes de investir mais um real.',
    chips: ['Auditoria'],
  },
  {
    rotulo: 'Etapa 02 · semana 1',
    titulo: 'Quanto entra, onde entra e com qual meta.',
    texto: 'Plano de verba por etapa do funil e a meta de custo por venda que faz o mês fechar.',
    chips: ['Auditoria', 'Plano'],
  },
  {
    rotulo: 'Etapa 03 · semanas 2 a 6',
    titulo: 'Criativo novo toda semana, não todo mês.',
    texto: 'Estrutura no ar, ciclo de teste curto e leitura diária de custo. O que não vende sai.',
    chips: ['Auditoria', 'Plano', 'Teste'],
  },
  {
    rotulo: 'Etapa 04 · do mês 2 em diante',
    titulo: 'Sobe verba no que funciona. Corta o resto.',
    texto:
      'Escala com controle de custo, relatório semanal e reunião de 20 minutos com o número da venda.',
    chips: ['Auditoria', 'Plano', 'Teste', 'Escala'],
  },
]

const PASSOS = [
  {
    titulo: 'Diagnóstico e auditoria',
    texto:
      'Conta de anúncio, site, rastreamento e atendimento. Sai um mapa do que está travando a venda.',
  },
  {
    titulo: 'Plano de verba',
    texto: 'Quanto investir, em qual etapa do funil e com qual meta de custo por venda.',
  },
  {
    titulo: 'Construção e teste',
    texto:
      'Estrutura, criativo e página no ar. Ciclo de teste curto para achar o anúncio que escala.',
  },
  {
    titulo: 'Escala com controle',
    texto: 'Sobe verba no que dá retorno e corta o resto. Relatório semanal com o número da venda.',
  },
]

const NOMES = ['Auditoria', 'Plano', 'Teste', 'Escala']

export function Metodo() {
  const [ativo, setAtivo] = useState(0)
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    // em telas estreitas o painel não é sticky, então some a navegação por hover
    const mq = window.matchMedia('(max-width: 1000px)')
    const aplica = () => setSticky(!mq.matches)
    aplica()
    mq.addEventListener('change', aplica)
    return () => mq.removeEventListener('change', aplica)
  }, [])

  const etapa = ETAPAS[ativo]

  return (
    <section className="blk method" id="metodo">
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <p className="eyebrow">Como a gente trabalha</p>
          </Reveal>
          <Reveal delay={2}>
            <h2>
              Primeiro o diagnóstico.
              <br />
              Depois o anúncio.
            </h2>
          </Reveal>
          <Reveal delay={3}>
            <p className="muted" style={{ maxWidth: '56ch' }}>
              Nenhuma campanha começa antes de a gente saber quanto custa a sua venda hoje e onde
              ela está escapando.
            </p>
          </Reveal>
        </div>

        <div className="steps">
          <div className="step-list">
            {PASSOS.map((p, i) => (
              <div
                key={p.titulo}
                className={`step ${i === ativo ? 'on' : ''}`}
                onClick={() => setAtivo(i)}
                onPointerEnter={() => sticky && setAtivo(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setAtivo(i)
                  }
                }}
              >
                <div className="num">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="step-visual">
            <div>
              <div className="vh">{etapa.rotulo}</div>
              <div className="big">{etapa.titulo}</div>
              <div className="vd">{etapa.texto}</div>
            </div>
            <div>
              <div className="flow">
                {NOMES.map((n, i) => (
                  <span key={n} style={{ display: 'contents' }}>
                    <span className={`chip ${i === ativo ? 'on' : ''}`}>{n}</span>
                    {i < NOMES.length - 1 && <span className="arrowx">→</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
