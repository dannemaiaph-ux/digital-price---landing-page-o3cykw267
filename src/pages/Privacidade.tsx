import { Link } from 'react-router-dom'
import { Logo } from '@/components/landing/Bits'
import { WHATSAPP } from '@/components/landing/Formulario'
import '@/landing.css'
import './privacidade.css'

/** Política de Privacidade — LGPD. Os dados da empresa no bloco inicial
 *  precisam ser preenchidos pela Dani antes de publicar. */
const Privacidade = () => (
  <div className="dp-site">
    <header style={{ borderBottom: '1px solid var(--line)', padding: '20px 0' }}>
      <div
        className="wrap"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}
      >
        <Link to="/" aria-label="Digital Price — início">
          <Logo height={40} />
        </Link>
        <Link
          to="/"
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--paper)',
            border: '1px solid var(--line-2)',
            padding: '11px 20px',
            borderRadius: 999,
          }}
        >
          ← Voltar ao site
        </Link>
      </div>
    </header>

    <main className="wrap" style={{ padding: '64px 0 80px', maxWidth: 760 }}>
      <h1 style={{ marginBottom: 14 }}>Política de Privacidade</h1>
      <span
        style={{
          fontSize: 13,
          color: 'var(--muted-2)',
          display: 'block',
          marginBottom: 44,
        }}
      >
        Última atualização: 27 de novembro de 2026
      </span>

      <p>
        Esta política explica quais dados a <strong>Digital Price</strong> coleta neste site, para
        que serve cada um, com quem são compartilhados e como você pode pedir a exclusão. Foi
        escrita para ser lida — não para esconder obrigação legal em texto incompreensível.
      </p>

      <h2>1. Quem é o responsável</h2>
      <p>
        A Digital Price é a controladora dos dados coletados neste site. O contato para qualquer
        assunto relacionado a privacidade é{' '}
        <a href="mailto:contato@digitalprice.com.br">contato@digitalprice.com.br</a>.
      </p>
      <div className="ph-box" style={{ margin: '26px 0' }}>
        <p style={{ margin: '0 0 10px' }}>
          <strong>Razão social:</strong> [preencher]
        </p>
        <p style={{ margin: '0 0 10px' }}>
          <strong>CNPJ:</strong> [preencher]
        </p>
        <p style={{ margin: 0 }}>
          <strong>Endereço:</strong> [preencher]
        </p>
      </div>

      <h2>2. Quais dados coletamos</h2>
      <p>
        Só o que você digita no formulário de diagnóstico e o que o navegador envia automaticamente:
      </p>
      <ul>
        <li>
          <strong>Dados do formulário:</strong> nome, número de WhatsApp, nome do negócio, se você
          já anuncia e a faixa de verba mensal.
        </li>
        <li>
          <strong>Dados de navegação:</strong> páginas visitadas, tempo de permanência, tipo de
          dispositivo, navegador e origem do acesso (por exemplo, se veio de um anúncio).
        </li>
        <li>
          <strong>Dados de interação com anúncios:</strong> quando as ferramentas de mensuração
          estão ativas, registramos que uma visita gerou contato — sem identificar quem você é fora
          do site.
        </li>
      </ul>
      <p>
        Não coletamos CPF, dados bancários, dados de cartão, dados sensíveis ou informações de
        menores de idade. Não pedimos senha em nenhum momento.
      </p>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>
          <strong>Responder o seu contato</strong> e entregar o diagnóstico que você pediu.
        </li>
        <li>
          <strong>Qualificar o atendimento</strong> — saber a faixa de verba ajuda a não fazer você
          perder tempo com uma proposta fora do seu cenário.
        </li>
        <li>
          <strong>Medir o desempenho do site e das campanhas</strong>, para saber o que funciona e
          cortar o que não funciona.
        </li>
        <li>
          <strong>Cumprir obrigação legal</strong> ou exercer direito em processo, quando houver.
        </li>
      </ul>
      <p>
        Não usamos seus dados para vender lista, fazer parceria de e-mail marketing com terceiros ou
        qualquer finalidade diferente destas.
      </p>

      <h2>4. Base legal</h2>
      <p>
        Tratamos os dados do formulário com base no <strong>seu consentimento</strong> (art. 7º, I
        da LGPD), dado no momento em que você envia o formulário, e no{' '}
        <strong>legítimo interesse</strong> para as métricas de navegação (art. 7º, IX), sempre
        limitadas ao mínimo necessário.
      </p>

      <h2>5. Com quem compartilhamos</h2>
      <p>
        Compartilhamos apenas com quem é necessário para o site funcionar e para medir resultado:
      </p>
      <ul>
        <li>
          <strong>Meta Platforms</strong> (Pixel e API de Conversões), quando ativos, para medir
          campanhas no Facebook e Instagram.
        </li>
        <li>
          <strong>Google</strong> (Google Analytics e Google Tag Manager), quando ativos, para medir
          visitas e conversões.
        </li>
        <li>
          <strong>Provedor de hospedagem</strong> do site, que armazena os arquivos e registros
          técnicos de acesso.
        </li>
        <li>
          <strong>WhatsApp</strong>, quando você escolhe continuar a conversa por lá — a partir
          desse momento valem também as políticas do próprio WhatsApp.
        </li>
      </ul>
      <p>
        Esses serviços podem processar dados fora do Brasil. A transferência é feita com base nas
        cláusulas contratuais e garantias previstas na LGPD para transferência internacional.
      </p>

      <h2>6. Por quanto tempo guardamos</h2>
      <p>
        Os dados do formulário ficam guardados por <strong>24 meses</strong> a partir do último
        contato, para dar continuidade ao atendimento. Depois disso são excluídos, salvo se houver
        obrigação legal de guarda ou relação contratual ativa. Os dados de navegação seguem o prazo
        de retenção das ferramentas de mensuração (padrão de 14 meses no Google Analytics).
      </p>

      <h2>7. Seus direitos</h2>
      <p>A LGPD garante a você, a qualquer momento e sem custo:</p>
      <ul>
        <li>Confirmar se tratamos seus dados e acessar o que temos.</li>
        <li>Corrigir dado incompleto, inexato ou desatualizado.</li>
        <li>Pedir anonimização, bloqueio ou eliminação de dado desnecessário ou excessivo.</li>
        <li>Revogar o consentimento e pedir a exclusão dos dados.</li>
        <li>Saber com quem compartilhamos.</li>
        <li>Solicitar a portabilidade dos dados a outro fornecedor.</li>
      </ul>
      <p>
        Para exercer qualquer um deles, escreva para{' '}
        <a href="mailto:contato@digitalprice.com.br">contato@digitalprice.com.br</a> com o assunto
        "Privacidade". Respondemos em até 15 dias.
      </p>

      <h2>8. Cookies e tecnologias de medição</h2>
      <p>
        O site usa cookies próprios e de terceiros para lembrar preferências e medir tráfego. Você
        pode bloquear ou apagar cookies nas configurações do seu navegador — o site continua
        funcionando, mas algumas medições deixam de ser registradas. Se preferir não ser medido, use
        o modo de navegação privada ou um bloqueador de rastreadores.
      </p>

      <h2>9. Segurança</h2>
      <p>
        O site é servido por conexão criptografada (HTTPS). O acesso aos dados coletados é restrito
        a quem precisa dele para responder o seu contato. Nenhum sistema é imune a falha, mas
        trabalhamos com o princípio de guardar o mínimo possível pelo menor tempo possível — o que
        reduz o impacto de qualquer incidente.
      </p>

      <h2>10. Alterações desta política</h2>
      <p>
        Se esta política mudar, a data de atualização no topo muda junto. Mudança relevante no uso
        dos dados será comunicada a quem tiver contato registrado.
      </p>

      <p style={{ marginTop: 40, fontSize: 13, color: 'var(--muted-2)' }}>
        Dúvida sobre privacidade?{' '}
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
          Fale com a gente no WhatsApp
        </a>
        .
      </p>
    </main>

    <footer>
      <div
        className="wrap"
        style={{ display: 'flex', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap' }}
      >
        <span>© 2026 Digital Price. Todos os direitos reservados.</span>
        <Link to="/">digitalprice.com.br</Link>
      </div>
    </footer>
  </div>
)

export default Privacidade
