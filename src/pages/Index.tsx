import { useState } from 'react'
import { Logo, Reveal } from '@/components/landing/Bits'
import { Metodo } from '@/components/landing/Metodo'
import { Faq } from '@/components/landing/Faq'
import { Formulario, WHATSAPP } from '@/components/landing/Formulario'
import '@/landing.css'

const SERVICOS = [
  {
    ico: '◈',
    titulo: 'Gestão de tráfego pago',
    texto:
      'Estrutura de campanha montada por etapa do funil, verba distribuída por resultado e otimização semanal — não mensal.',
    tags: ['Meta Ads', 'Google Ads', 'TikTok'],
  },
  {
    ico: '◐',
    titulo: 'Criativos que vendem',
    texto:
      'Roteiro, edição e teste de anúncio em ciclos curtos. O criativo é o que controla o custo: a gente testa até achar o que escala.',
    tags: ['Vídeo', 'Estático', 'UGC'],
  },
  {
    ico: '▤',
    titulo: 'Estrutura de conversão',
    texto:
      'O anúncio trouxe o clique, a página tem que fechar. Landing page, formulário e WhatsApp organizado para não perder o lead no caminho.',
    tags: ['Landing page', 'Formulário', 'Integração'],
  },
  {
    ico: '◉',
    titulo: 'Dados e acompanhamento',
    texto:
      'Rastreamento correto (Pixel, CAPI, GA4) e um painel que você abre quando quiser. Reunião semanal de 20 minutos com o que mudou e por quê.',
    tags: ['GA4', 'CAPI', 'Painel'],
  },
]

const PLATAFORMAS = [
  ['M', 'Meta Ads'],
  ['G', 'Google Ads'],
  ['T', 'TikTok Ads'],
  ['L', 'LinkedIn Ads'],
  ['Y', 'YouTube Ads'],
  ['G4', 'GA4'],
  ['C', 'Pixel & CAPI'],
  ['S', 'Tag Manager'],
]

const Index = () => {
  const [menu, setMenu] = useState(false)

  return (
    <div className="dp-site">
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="logo" aria-label="Digital Price — início">
            <Logo />
          </a>
          <nav className="nav-links">
            <a href="#servicos">Serviços</a>
            <a href="#metodo">Método</a>
            <a href="#prova">Prova</a>
            <a href="#quem">Quem atende</a>
            <a href="#faq">Dúvidas</a>
          </nav>
          <div className="nav-cta">
            <a href="#diagnostico" className="btn btn-primary">
              Quero o diagnóstico <span className="arr">→</span>
            </a>
            <button
              className="burger"
              aria-label="Abrir menu"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <div className={`mmenu ${menu ? 'open' : ''}`} aria-hidden={!menu}>
        <button className="mx" aria-label="Fechar menu" onClick={() => setMenu(false)}>
          ✕
        </button>
        <a href="#servicos" onClick={() => setMenu(false)}>
          Serviços
        </a>
        <a href="#metodo" onClick={() => setMenu(false)}>
          Método
        </a>
        <a href="#prova" onClick={() => setMenu(false)}>
          Prova
        </a>
        <a href="#quem" onClick={() => setMenu(false)}>
          Quem atende
        </a>
        <a href="#faq" onClick={() => setMenu(false)}>
          Dúvidas
        </a>
        <a href="#diagnostico" className="btn btn-primary" onClick={() => setMenu(false)}>
          Quero o diagnóstico <span className="arr">→</span>
        </a>
      </div>

      {/* ============ HERO ============ */}
      <section className="hero" id="top">
        <div className="hero-bg">
          <div className="grid-lines" />
          <div className="glow" />
          <div className="glow-2" />
        </div>

        <div className="wrap hero-in">
          <div className="hero-top">
            <div>
              <p className="eyebrow h-rise d1">Gestão de tráfego pago para quem já vende</p>
              <h1>
                <span className="line h-rise d2">Mais vendas com o</span>
                <span className="line h-rise d3">
                  <span className="hl">mesmo orçamento</span>
                </span>
                <span className="line h-rise d3">de anúncio.</span>
              </h1>
              <p className="lead h-rise d4">
                A Digital Price assume a sua operação de anúncios, corta o que só consome verba e
                devolve o número que decide o mês:{' '}
                <strong style={{ color: '#fff' }}>quanto custa cada venda</strong>.
              </p>
              <div className="hero-cta h-rise d5">
                <a href="#diagnostico" className="btn btn-primary">
                  Quero meu diagnóstico <span className="arr">→</span>
                </a>
                <a href="#prova" className="btn btn-ghost">
                  Ver como pensamos
                </a>
              </div>
              <div className="micro h-rise d6">
                <span className="dot" /> Diagnóstico em vídeo, em até 48h
                <span className="dot" /> sem fidelidade
                <span className="dot" /> você fica com o vídeo
              </div>
            </div>

            <aside className="price-card h-rise d4" aria-label="Preço e condições">
              <div className="ch">
                <span>Preço publicado</span>
                <span className="live">
                  <i />
                  sem letra miúda
                </span>
              </div>
              <div className="prow-p">
                <span>Honorário de gestão</span>
                <b className="up">R$ 1.310</b>
              </div>
              <div className="prow-p">
                <span>Verba mínima de anúncio</span>
                <b>R$ 1.000</b>
              </div>
              <div className="prow-p">
                <span>Fidelidade</span>
                <b>Não tem</b>
              </div>
              <div className="prow-p">
                <span>A conta de anúncio</span>
                <b>É sua</b>
              </div>
              <div className="foot">
                Honorário a partir de, por mês. Sem comissão sobre a verba e sem taxa de setup. A
                verba é paga por você direto na plataforma.
              </div>
            </aside>
          </div>
        </div>

        <div className="plats">
          <div className="lbl">Onde rodamos campanha</div>
          <div className="marquee">
            {[...PLATAFORMAS, ...PLATAFORMAS].map(([b, nome], i) => (
              <div className="mq-item" key={`${nome}-${i}`}>
                <span className="b">{b}</span> {nome}
              </div>
            ))}
          </div>
          <div className="disclaimer">
            Ferramentas que operamos — não somos certificados nem parceiros oficiais das
            plataformas.
          </div>
        </div>
      </section>

      {/* ============ DORES ============ */}
      <section className="blk prob">
        <div className="wrap">
          <div className="sec-head">
            <Reveal>
              <p className="eyebrow">O que costuma estar errado</p>
            </Reveal>
            <Reveal delay={2}>
              <h2>
                O problema quase nunca é falta de anúncio.
                <br />É verba que entra sem critério.
              </h2>
            </Reveal>
          </div>
          <div className="prob-grid">
            <Reveal>
              <div className="prob-item">
                <div className="n">01</div>
                <h3>Campanha ligada no automático</h3>
                <p>
                  Conjunto rodando há meses sem revisão, público saturado, criativo cansado. O
                  dinheiro sai todo dia e ninguém sabe qual anúncio trouxe venda.
                </p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="prob-item">
                <div className="n">02</div>
                <h3>Relatório bonito, caixa vazio</h3>
                <p>
                  Entrega cheia de alcance e impressão, e nenhuma linha sobre o que virou cliente.
                  Métrica que não é venda é enfeite.
                </p>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="prob-item">
                <div className="n">03</div>
                <h3>Tudo depende de uma pessoa</h3>
                <p>
                  Quando o gestor viaja, a conta para. Sem processo, sem registro e sem ninguém que
                  saiba o que já foi testado.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SERVIÇOS ============ */}
      <section className="blk" id="servicos">
        <div className="wrap">
          <div className="sec-head">
            <Reveal>
              <p className="eyebrow">O que a Digital Price entrega</p>
            </Reveal>
            <Reveal delay={2}>
              <h2>Quatro frentes, um objetivo: baixar o custo da sua venda.</h2>
            </Reveal>
          </div>
          <div className="svc-grid">
            {SERVICOS.map((s, i) => (
              <Reveal key={s.titulo} delay={i % 2 === 0 ? 0 : 2}>
                <article className="svc">
                  <div className="ico">{s.ico}</div>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <div className="tags">
                    {s.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Metodo />

      {/* ============ PROVA DE MÉTODO ============ */}
      <section className="blk" id="prova">
        <div className="wrap">
          <div className="sec-head">
            <Reveal>
              <p className="eyebrow">Prova de raciocínio</p>
            </Reveal>
            <Reveal delay={2}>
              <h2>Não temos case para mostrar. Temos como pensamos.</h2>
            </Reveal>
            <Reveal delay={3}>
              <p className="lead" style={{ fontSize: 17 }}>
                A Digital Price está recomeçando e não vai inventar número de resultado. O que dá
                para mostrar é o raciocínio: abaixo, um exemplo de diagnóstico — montado para
                ilustrar como olhamos uma conta, não um cliente nosso.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <div className="dcase">
              <span className="tag-anon">
                Exemplo didático · e-commerce de moda · cenário ilustrativo
              </span>
              <h3>“O anúncio não é o problema. A página derruba o que o anúncio conquista.”</h3>
              <div className="dcase-grid">
                <div className="dc-item">
                  <span className="dc-n">Achado 01</span>
                  <h4>Pixel disparando compra em dobro</h4>
                  <p>
                    Evento de compra enviado pelo tema e pelo app de integração ao mesmo tempo. A
                    conta lê o dobro de conversões e otimiza para um público que não existe. O custo
                    por compra real é o dobro do reportado.
                  </p>
                </div>
                <div className="dc-item">
                  <span className="dc-n">Achado 02</span>
                  <h4>Verba concentrada em público frio</h4>
                  <p>
                    Quase todo o orçamento em prospecção e uma fatia mínima em remarketing —
                    justamente quem já visitou a loja. Redistribuir por etapa do funil costuma ser a
                    mudança de maior impacto no início.
                  </p>
                </div>
                <div className="dc-item">
                  <span className="dc-n">Achado 03</span>
                  <h4>Página sem prova e sem frete claro</h4>
                  <p>
                    O custo do frete só aparece no checkout e metade dos carrinhos abandonados para
                    ali. Mostrar prazo e valor na página do produto rende mais que qualquer ajuste
                    de lance.
                  </p>
                </div>
              </div>
              <div className="dcase-foot">
                <p>
                  <b>O que faríamos na primeira semana:</b> corrigir o evento de compra,
                  redistribuir a verba por etapa do funil e subir uma versão da página com frete
                  visível. Só depois disso mexer em criativo.
                </p>
                <span className="dcase-note">
                  Este é um exemplo de método, não um resultado. Quando tivermos case com
                  autorização do cliente, é ele que entra aqui.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PARA QUEM É ============ */}
      <section className="blk" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <Reveal>
              <p className="eyebrow">Filtro honesto</p>
            </Reveal>
            <Reveal delay={2}>
              <h2>Para quem é — e para quem não é.</h2>
            </Reveal>
          </div>
          <div className="fit-grid">
            <Reveal>
              <div className="fit-col yes">
                <h3>Faz sentido se você…</h3>
                <ul>
                  <li>
                    Já investe pelo menos <b>R$ 1.000/mês</b> em anúncio
                  </li>
                  <li>Vende algo com margem que aguenta pagar por cliente</li>
                  <li>Sabe dizer quanto vale uma venda para você</li>
                  <li>Consegue responder um lead em até algumas horas</li>
                  <li>Aceita mexer em página, oferta e atendimento — não só no anúncio</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="fit-col no">
                <h3>Não faz sentido se você…</h3>
                <ul>
                  <li>Está começando e ainda não tem produto validado</li>
                  <li>Quer resultado em 7 dias com R$ 500 de verba</li>
                  <li>Precisa que a agência prometa faturamento garantido</li>
                  <li>Não tem quem responda o lead que o anúncio trouxer</li>
                  <li>Procura o menor preço do mercado</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ QUEM ATENDE ============ */}
      <section className="blk" style={{ paddingTop: 0 }} id="quem">
        <div className="wrap">
          <div className="sec-head">
            <Reveal>
              <p className="eyebrow">Sem intermediário</p>
            </Reveal>
            <Reveal delay={2}>
              <h2>Quem olha a sua conta tem nome.</h2>
            </Reveal>
            <Reveal delay={3}>
              <p className="muted" style={{ maxWidth: '56ch' }}>
                Não tem central de atendimento nem gerente que repassa recado. Você fala com quem
                mexe.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <div className="who-card">
              <div className="who-photo">
                [foto da Dani]
                <br />
                troque este bloco pela imagem
              </div>
              <div className="who-body">
                <h3>Dani Maia</h3>
                <span className="who-role">Responsável pela operação</span>
                <p className="who-txt">
                  A conta de anúncio, a página e as decisões de verba passam por mim. É comigo que
                  você fala na reunião semanal — e é meu contato que você tem, não um número de
                  protocolo.
                </p>
                <p className="who-txt ph-box">
                  [Aqui entram 2 ou 3 linhas verdadeiras sobre a sua trajetória: há quanto tempo
                  atua com tráfego, que tipo de conta já operou, formação ou cursos. Isso vai ser
                  perguntado na call — só entra o que você puder comprovar.]
                </p>
                <div className="who-links">
                  <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
                    Falar direto no WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ RISCO INVERTIDO ============ */}
      <section className="blk" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="risk">
              <p className="eyebrow">Risco invertido</p>
              <h2>Se não entregarmos o combinado, o risco é nosso.</h2>
              <div className="risk-grid">
                <div className="rk">
                  <span className="rk-n">01</span>
                  <h4>Sem fidelidade</h4>
                  <p>Contrato mensal. Você avisa com 30 dias e sai — sem multa, sem letra miúda.</p>
                </div>
                <div className="rk">
                  <span className="rk-n">02</span>
                  <h4>Checkpoint de 30 dias</h4>
                  <p>
                    Se o plano e a estrutura não estiverem no ar no prazo que combinamos, você não
                    paga o segundo mês.
                  </p>
                </div>
                <div className="rk">
                  <span className="rk-n">03</span>
                  <h4>A conta é sua</h4>
                  <p>
                    Acesso de administrador fica sempre com você. Sair não significa perder
                    histórico nem pixel.
                  </p>
                </div>
                <div className="rk">
                  <span className="rk-n">04</span>
                  <h4>Sem promessa de faturamento</h4>
                  <p>
                    Ninguém honesto garante número de venda. Garantimos método, prazo e
                    transparência no custo.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FUNDADOR ============ */}
      <section className="blk" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="found">
              <div>
                <p className="eyebrow">3 contas neste ciclo</p>
                <h3>Condição de fundador: preço menor em troca de ser case.</h3>
                <p>
                  A Digital Price está montando portfólio. Nas{' '}
                  <b>3 primeiras contas fechadas até o fim deste ciclo</b>, você paga a condição de
                  fundador — e o que a gente pede em troca é explícito: autorização para publicar os
                  números, um depoimento em vídeo no fim do projeto e acesso ao longo do trabalho
                  para documentar o processo.
                </p>
                <p>
                  Não quer aparecer? Sem problema: paga o preço cheio e a conta fica privada. Quando
                  as 3 vagas fecharem, este bloco sai do ar.
                </p>
              </div>
              <div className="found-side">
                <div className="found-item">
                  <span>Você recebe</span>
                  <b>Condição especial no honorário</b>
                </div>
                <div className="found-item">
                  <span>A gente pede</span>
                  <b>Ser case documentado</b>
                </div>
                <div className="found-item">
                  <span>Prazo</span>
                  <b>Até fechar as 3 contas</b>
                </div>
                <div className="found-item">
                  <span>Critério</span>
                  <b>Verba a partir de R$ 1.000</b>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Faq />

      {/* ============ CTA FINAL ============ */}
      <section className="blk final" id="diagnostico">
        <div className="hero-bg">
          <div className="glow" />
        </div>
        <div className="wrap final-grid">
          <div>
            <Reveal>
              <p className="eyebrow">Diagnóstico em vídeo</p>
            </Reveal>
            <Reveal delay={2}>
              <h2>Descubra onde a sua verba está vazando.</h2>
            </Reveal>
            <Reveal delay={3}>
              <p className="lead" style={{ fontSize: 17 }}>
                Você dá acesso de leitura à sua conta de anúncio. Em até 48 horas a gente grava um
                vídeo de 10 minutos olhando os números reais do seu caso — o que está errado, o que
                faria diferença e em que ordem.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <ul>
                <li>
                  <span className="ck">✓</span> Análise da conta, do rastreamento e da página
                </li>
                <li>
                  <span className="ck">✓</span> Os erros encontrados, em ordem de impacto no seu
                  custo
                </li>
                <li>
                  <span className="ck">✓</span> O que faríamos nas primeiras duas semanas
                </li>
                <li>
                  <span className="ck">✓</span> Você fica com o vídeo, execute com quem quiser
                </li>
              </ul>
            </Reveal>
          </div>

          <Formulario />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="f-grid">
            <div>
              <div style={{ marginBottom: 14 }}>
                <Logo height={38} />
              </div>
              <p style={{ maxWidth: '34ch', fontSize: 13, color: '#8E959B' }}>
                Gestão de tráfego pago e estrutura de conversão para negócios que já vendem.
              </p>
            </div>
            <div>
              <h4>Navegar</h4>
              <a href="#servicos">Serviços</a>
              <a href="#metodo">Método</a>
              <a href="#prova">Prova de método</a>
              <a href="#quem">Quem atende</a>
              <a href="#faq">Dúvidas</a>
            </div>
            <div>
              <h4>Contato</h4>
              <a href="#diagnostico">Diagnóstico em vídeo</a>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
                WhatsApp (91) 99323-7880
              </a>
              <a href="mailto:contato@digitalprice.com.br">contato@digitalprice.com.br</a>
            </div>
          </div>
          <div className="f-bottom">
            <span>© 2026 Digital Price. Todos os direitos reservados.</span>
            <span style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <a href="/privacidade" style={{ color: '#A9B0B5' }}>
                Política de privacidade
              </a>
              <span className="ph">[CNPJ · endereço]</span>
            </span>
          </div>
        </div>
      </footer>

      <a
        className="wa"
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
          'Olá! Vim pelo site e quero o diagnóstico em vídeo.',
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.03.24-3.47-.72-2.94-1.16-4.79-4.2-4.94-4.4-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.48.24.58.8 1.99.87 2.13.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.14.15-.29.31-.12.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.65.78 1.94.92.29.14.48.22.55.34.07.13.07.75-.17 1.43z" />
        </svg>
        <span>Falar no WhatsApp</span>
      </a>
    </div>
  )
}

export default Index
