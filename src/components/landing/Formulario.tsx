import { useState } from 'react'

/** WhatsApp que recebe os leads. Trocar aqui muda todos os links da página. */
export const WHATSAPP = '5591993237880'

type Dados = {
  nome: string
  whatsapp: string
  negocio: string
  jaAnuncia: string
  verba: string
}

const OPCOES_JA = [
  { v: 'com_agencia', t: 'Sim, com uma agência' },
  { v: 'eu_mesmo', t: 'Sim, eu mesmo' },
  { v: 'freelancer', t: 'Sim, com freelancer' },
  { v: 'nao_anuncia', t: 'Não, vou começar agora' },
]

const OPCOES_VERBA = [
  { v: 'menos_1k', t: 'Menos de R$ 1.000' },
  { v: '1k_3k', t: 'R$ 1.000 a R$ 3 mil' },
  { v: '3k_10k', t: 'R$ 3 mil a R$ 10 mil' },
  { v: '10k_30k', t: 'R$ 10 mil a R$ 30 mil' },
  { v: 'acima_30k', t: 'Acima de R$ 30 mil' },
]

/** Máscara de telefone brasileiro: (91) 99323-7880 */
function mascaraTelefone(valor: string) {
  const v = valor.replace(/\D/g, '').slice(0, 11)
  if (v.length > 6) {
    const ddd = v.slice(0, 2)
    const resto = v.slice(2)
    return `(${ddd}) ${resto.slice(0, resto.length - 4)}-${resto.slice(-4)}`
  }
  if (v.length > 2) return `(${v.slice(0, 2)}) ${v.slice(2)}`
  if (v.length > 0) return `(${v}`
  return ''
}

export function Formulario() {
  const [dados, setDados] = useState<Dados>({
    nome: '',
    whatsapp: '',
    negocio: '',
    jaAnuncia: '',
    verba: '',
  })
  const [erros, setErros] = useState<Partial<Record<keyof Dados, string>>>({})
  const [enviando, setEnviando] = useState(false)
  const [pronto, setPronto] = useState(false)

  const set = (campo: keyof Dados, valor: string) => {
    setDados((d) => ({ ...d, [campo]: valor }))
    setErros((e) => ({ ...e, [campo]: undefined }))
  }

  const validar = () => {
    const e: Partial<Record<keyof Dados, string>> = {}
    if (dados.nome.trim().length < 2) e.nome = 'Escreva seu nome.'
    if (dados.whatsapp.replace(/\D/g, '').length < 10)
      e.whatsapp = 'Digite o WhatsApp com DDD — 10 ou 11 números.'
    if (dados.negocio.trim().length < 2) e.negocio = 'Escreva o nome do seu negócio.'
    if (!dados.jaAnuncia) e.jaAnuncia = 'Escolha uma opção.'
    if (!dados.verba) e.verba = 'Escolha uma faixa de verba.'
    setErros(e)
    return Object.keys(e).length === 0
  }

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validar()) {
      const primeiro = document.querySelector('.field.invalid input, .field.invalid select')
      ;(primeiro as HTMLElement | null)?.focus()
      return
    }

    setEnviando(true)

    const jaTexto = OPCOES_JA.find((o) => o.v === dados.jaAnuncia)?.t ?? dados.jaAnuncia
    const verbaTexto = OPCOES_VERBA.find((o) => o.v === dados.verba)?.t ?? dados.verba

    const payload = {
      nome: dados.nome.trim(),
      whatsapp: dados.whatsapp.trim(),
      whatsapp_numeros: dados.whatsapp.replace(/\D/g, ''),
      negocio: dados.negocio.trim(),
      ja_anuncia: jaTexto,
      verba: verbaTexto,
      origem: 'landing_digitalprice',
      enviado_em: new Date().toISOString(),
    }

    // medição: nunca pode bloquear o lead
    try {
      const w = window as unknown as {
        fbq?: (...a: unknown[]) => void
        gtag?: (...a: unknown[]) => void
        dataLayer?: unknown[]
      }
      w.fbq?.('track', 'Lead')
      w.gtag?.('event', 'generate_lead', { currency: 'BRL', value: 0 })
      w.dataLayer?.push({
        event: 'generate_lead',
        lead_source: 'landing_dp',
        faixa_verba: verbaTexto,
        ja_anuncia: jaTexto,
      })
    } catch {
      /* silencioso de propósito */
    }

    const endpoint = (window as unknown as { DP?: { formEndpoint?: string } }).DP?.formEndpoint
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      } catch {
        /* o lead não pode se perder por falha do endpoint */
      }
    }

    setEnviando(false)
    setPronto(true)
  }

  const mensagemWhats = encodeURIComponent(
    `Olá! Vim pelo site da Digital Price e quero o diagnóstico.\n\n` +
      `Nome: ${dados.nome}\n` +
      `WhatsApp: ${dados.whatsapp}\n` +
      `Negócio: ${dados.negocio}\n` +
      `Já anuncia: ${OPCOES_JA.find((o) => o.v === dados.jaAnuncia)?.t ?? ''}\n` +
      `Verba/mês: ${OPCOES_VERBA.find((o) => o.v === dados.verba)?.t ?? ''}`,
  )

  if (pronto) {
    return (
      <form className="card" onSubmit={(e) => e.preventDefault()}>
        <div className="ok show" role="status" aria-live="polite">
          <div className="ic">✓</div>
          <h3>Tudo certo, {dados.nome.split(' ')[0] || 'obrigado'}.</h3>
          <p>
            Recebi os dados da <strong>{dados.negocio}</strong>. Vou te chamar no WhatsApp em até{' '}
            <strong>1 dia útil</strong> pedindo o acesso de leitura à conta de anúncio. Com o
            acesso, o vídeo com o diagnóstico sai em até 48 horas.
          </p>
          <a
            className="btn btn-primary"
            href={`https://wa.me/${WHATSAPP}?text=${mensagemWhats}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Adiantar pelo WhatsApp <span className="arr">→</span>
          </a>
          <p style={{ marginTop: 16 }}>
            <button
              type="button"
              onClick={() => {
                setPronto(false)
                setDados({ nome: '', whatsapp: '', negocio: '', jaAnuncia: '', verba: '' })
              }}
              style={{
                fontSize: 12.5,
                color: 'var(--muted-2)',
                background: 'none',
                border: 0,
                borderBottom: '1px solid var(--muted-2)',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Enviar outro contato
            </button>
          </p>
        </div>
      </form>
    )
  }

  return (
    <form className="card" onSubmit={enviar} noValidate>
      <div className="fh">Quero o diagnóstico em vídeo</div>
      <div className="fs">
        Leva 40 segundos. Respondemos em até 1 dia útil pedindo o acesso à conta.
      </div>

      <div className={`field ${erros.nome ? 'invalid' : ''}`}>
        <label htmlFor="nome">Seu nome</label>
        <input
          id="nome"
          name="nome"
          type="text"
          placeholder="Nome e sobrenome"
          autoComplete="name"
          maxLength={60}
          value={dados.nome}
          onChange={(e) => set('nome', e.target.value)}
        />
        <span className="err">{erros.nome}</span>
      </div>

      <div className={`field ${erros.whatsapp ? 'invalid' : ''}`}>
        <label htmlFor="whats">WhatsApp com DDD</label>
        <input
          id="whats"
          name="whatsapp"
          type="tel"
          placeholder="(00) 00000-0000"
          autoComplete="tel"
          inputMode="numeric"
          maxLength={16}
          value={dados.whatsapp}
          onChange={(e) => set('whatsapp', mascaraTelefone(e.target.value))}
        />
        <span className="err">{erros.whatsapp}</span>
      </div>

      <div className={`field ${erros.negocio ? 'invalid' : ''}`}>
        <label htmlFor="neg">Nome do seu negócio</label>
        <input
          id="neg"
          name="negocio"
          type="text"
          placeholder="Ex.: Loja Bela, Clínica Vida, Padaria do Zé"
          autoComplete="organization"
          maxLength={80}
          value={dados.negocio}
          onChange={(e) => set('negocio', e.target.value)}
        />
        <span className="err">{erros.negocio}</span>
      </div>

      <div className={`field ${erros.jaAnuncia ? 'invalid' : ''}`}>
        <label htmlFor="ja">Você já anuncia hoje?</label>
        <select
          id="ja"
          name="ja_anuncia"
          value={dados.jaAnuncia}
          onChange={(e) => set('jaAnuncia', e.target.value)}
        >
          <option value="">Selecione uma opção</option>
          {OPCOES_JA.map((o) => (
            <option key={o.v} value={o.v}>
              {o.t}
            </option>
          ))}
        </select>
        <span className="err">{erros.jaAnuncia}</span>
      </div>

      <div className={`field ${erros.verba ? 'invalid' : ''}`}>
        <label htmlFor="verba">Verba de anúncio por mês</label>
        <select
          id="verba"
          name="verba"
          value={dados.verba}
          onChange={(e) => set('verba', e.target.value)}
        >
          <option value="">Selecione uma opção</option>
          {OPCOES_VERBA.map((o) => (
            <option key={o.v} value={o.v}>
              {o.t}
            </option>
          ))}
        </select>
        <span className="err">{erros.verba}</span>
      </div>

      <button type="submit" className="btn btn-primary" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Quero meu diagnóstico'} <span className="arr">→</span>
      </button>

      <p className="legal">
        Seus dados são usados só para contato sobre o diagnóstico. Sem spam, sem lista
        compartilhada. Ao enviar você concorda com a{' '}
        <a href="/privacidade">política de privacidade</a>.
      </p>
    </form>
  )
}
