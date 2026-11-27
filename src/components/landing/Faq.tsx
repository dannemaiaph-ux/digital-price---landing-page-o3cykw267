import { useState } from 'react'
import { Reveal } from './Bits'

const PERGUNTAS = [
  {
    q: 'Quanto custa trabalhar com a Digital Price?',
    a: (
      <>
        <b>R$ 1.310 por mês, a partir</b>, de honorário de gestão. É valor fixo: não cobramos
        comissão sobre a verba nem taxa de setup. A verba de anúncio é paga por você direto na
        plataforma e fica sob seu controle. Acima desse piso, o valor acompanha o tamanho da
        operação e é fechado no diagnóstico.
      </>
    ),
  },
  {
    q: 'Existe investimento mínimo de verba?',
    a: (
      <>
        <b>Sim: R$ 1.000 por mês de verba de anúncio.</b> Abaixo disso não há volume suficiente para
        o teste chegar a um resultado confiável — a conta fica caro para você e frustrante para nós.
        Preferimos dizer isso agora, e não depois de três meses.
      </>
    ),
  },
  {
    q: 'Em quanto tempo vejo resultado?',
    a: (
      <>
        A estrutura no ar em até 30 dias, contados do acesso à conta. Os primeiros ajustes de custo
        costumam aparecer entre 15 e 30 dias. Escala com previsibilidade é conversa de 60 a 90 dias
        — e depende de página, oferta e atendimento, não só de anúncio. Quem promete 7 dias está
        vendendo outra coisa.
      </>
    ),
  },
  {
    q: 'Vocês já têm cases para mostrar?',
    a: (
      <>
        <b>Não, e não vamos inventar.</b> A Digital Price está recomeçando a operação. O que existe
        hoje é o diagnóstico de exemplo acima — um exercício de método, não um cliente. Em troca de
        condição especial nas primeiras contas, pedimos autorização para documentar o resultado e
        publicar. Quando tivermos número com nome e autorização, é ele que entra aqui.
      </>
    ),
  },
  {
    q: 'Tem fidelidade?',
    a: (
      <>
        <b>Não.</b> Contrato mensal, aviso prévio de 30 dias, sem multa. E existe o checkpoint de 30
        dias: se o plano e a estrutura não estiverem no ar no prazo combinado, você não paga o
        segundo mês.
      </>
    ),
  },
  {
    q: 'Preciso ter site pronto?',
    a: (
      <>
        Não. Se não tiver, montamos a estrutura de conversão. Se tiver, auditamos antes de apontar
        anúncio para ela — tráfego em página ruim é dinheiro no lixo.
      </>
    ),
  },
  {
    q: 'Vocês atendem o meu segmento?',
    a: (
      <>
        O foco é negócio que já vende e quer previsibilidade: e-commerce, clínica, serviço local e
        B2B. Se o seu caso estiver fora disso, falamos no diagnóstico em vez de aceitar e não
        entregar.
      </>
    ),
  },
  {
    q: 'Como começa, exatamente?',
    a: (
      <>
        <b>1.</b> Você preenche o formulário (40 segundos). <b>2.</b> A gente responde em até 1 dia
        útil pedindo acesso de leitura à sua conta de anúncio ou print dos últimos 30 dias.{' '}
        <b>3.</b> Em até 48h você recebe um vídeo de 10 minutos com o diagnóstico da conta.{' '}
        <b>4.</b> Se quiser seguir, marcamos 15 minutos para o plano. Sem acesso à conta não há
        diagnóstico — é o único filtro que pedimos.
      </>
    ),
  },
]

export function Faq() {
  const [aberto, setAberto] = useState<number | null>(null)

  return (
    <section className="blk" id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap faq-grid">
        <div>
          <Reveal>
            <p className="eyebrow">Dúvidas</p>
          </Reveal>
          <Reveal delay={2}>
            <h2>Antes de você perguntar.</h2>
          </Reveal>
          <Reveal delay={3}>
            <p className="muted" style={{ marginTop: 18, fontSize: 15, maxWidth: '32ch' }}>
              Ficou algo de fora? Chama no WhatsApp que a gente responde direto, sem robô.
            </p>
          </Reveal>
        </div>

        <div className="acc">
          {PERGUNTAS.map((p, i) => {
            const on = aberto === i
            return (
              <div key={p.q} className={`acc-item ${on ? 'open' : ''}`}>
                <button
                  className="acc-q"
                  onClick={() => setAberto(on ? null : i)}
                  aria-expanded={on}
                >
                  {p.q}
                  <span className="pm">+</span>
                </button>
                <div className="acc-a" style={{ height: on ? 'auto' : 0 }}>
                  <p>{p.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
