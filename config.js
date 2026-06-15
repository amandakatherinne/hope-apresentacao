export const config = {
  meta: {
    title: "Diagnóstico de Presença Digital — HOPE",
    description: "Análise completa de presença digital dos 9 médicos do Hospital de Olhos de Pernambuco",
    client: "HOPE — Hospital de Olhos de Pernambuco",
    createdAt: "2026-06-14"
  },
  theme: {
    colors: {
      bg: "#F0F4FF",
      text: "#060C20",
      textDim: "rgba(6, 12, 32, 0.45)",
      cyan: "#1B5FFF",
      purple: "#6637E8",
      accent: "#E8172A",
      success: "#00A85A",
      hazardRed: "#E8001C",
      hazardYellow: "#F5A000"
    },
    fonts: {
      display: "'Anton', sans-serif",
      body: "'Manrope', sans-serif",
      mono: "ui-monospace, 'JetBrains Mono', monospace",
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@300;400;600;700&display=swap"
    }
  },
  scenes: [

    /* ── s0 — CAPA ─────────────────────────────────────── */
    {
      id: "s0-cover",
      type: "hero",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        title: "DIAGNÓSTICO",
        secondaryTitle: "LOG DIGITAL · HOPE",
        secondaryTitleStyle: "cyan",
        subtitle: "Análise de presença digital dos 9 médicos — Recife & Caruaru — Jun/2026",
        effects: { neonFlicker: true, divider: true }
      }
    },

    /* ── s1 — QUEM FEZ ESTE DIAGNÓSTICO ────────────────── */
    {
      id: "s1-agencia",
      type: "whoWeAre",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        mainText: "LOG",
        subText: "DIGITAL",
        manifesto: {
          title: "QUEM FEZ ESTE DIAGNÓSTICO",
          text: "Agência especializada em marketing médico. Auditamos 6 canais por médico. Dados reais coletados. Cada número foi verificado diretamente na plataforma de origem."
        }
      }
    },

    /* ── s2 — O QUE AUDITAMOS ──────────────────────────── */
    {
      id: "s2-metodologia",
      type: "cards",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        header: {
          title: "O QUE AUDITAMOS",
          titleClass: "text-cyan",
          subtitle: "6 canais por médico · 9 médicos · 54 pontos de análise"
        },
        cards: [
          {
            icon: "ph-instagram-logo",
            title: "Redes Sociais",
            description: "Instagram de cada médico: existência do perfil, número de seguidores, frequência de postagem e data do último post. Verificado diretamente no Instagram via Chrome.",
            tint: ""
          },
          {
            icon: "ph-map-pin",
            title: "Reputação Local",
            description: "Google Meu Negócio (aparece nas buscas do Google Maps) e Doctoralia (diretório médico). Verificados via Google Maps e busca direta nas plataformas.",
            tint: ""
          },
          {
            icon: "ph-chart-line-up",
            title: "Tráfego Pago",
            description: "Meta ADS (Instagram e Facebook) via Biblioteca de Anúncios do Meta. Google ADS via Apify. Confirmado: nenhum dos 9 médicos investe em qualquer campanha paga.",
            tint: ""
          }
        ]
      }
    },

    /* ── s3 — PANORAMA GERAL ───────────────────────────── */
    {
      id: "s3-panorama",
      type: "statGrid",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        header: {
          title: "PANORAMA",
          highlight: "GERAL",
          highlightClass: "text-cyan",
          subtitle: "O retrato da presença digital dos 9 médicos do HOPE em junho de 2026"
        },
        stats: [
          { label: "SCORE MÉDIO DO GRUPO", value: "4.1", unit: "/10 — abaixo do potencial", icon: "ph-chart-bar", color: "cyan" },
          { label: "INVESTEM EM META ADS OU GOOGLE ADS", value: "0/9", unit: "nenhum médico", icon: "ph-chart-line-down", color: "accent" },
          { label: "TÊM GOOGLE MEU NEGÓCIO ATIVO", value: "3/9", unit: "fichas — nenhuma otimizada", icon: "ph-map-pin", color: "yellow" },
          { label: "POSTAM NO INSTAGRAM COM REGULARIDADE", value: "4/9", unit: "pelo menos 1×/mês", icon: "ph-instagram-logo", color: "purple" },
          { label: "SEGUIDORES SOMADOS NO INSTAGRAM", value: "46.745", unit: "base sem tráfego pago", icon: "ph-users", color: "success" },
          { label: "TÊM SITE PRÓPRIO ATIVO", value: "3/9", unit: "Bruna, Bernardo e Edilana", icon: "ph-globe", color: "cyan" }
        ]
      }
    },

    /* ── s4 — DRA. BRUNA VENTURA ───────────────────────── */
    {
      id: "s4-bruna",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dra. Bruna Ventura",
        specialty: "Catarata no Adulto e na Criança (Pediátrica)",
        city: "Recife",
        handle: "@drabrunaventura",
        score: "8",
        tier: "a",
        channels: [
          { label: "Instagram", status: "ok",   statusText: "Ativo",                  detail: "31.400 seguidores · 1.286 posts · ~13 posts/mês · último em 13/jun/2026" },
          { label: "Site Próprio", status: "ok", statusText: "Ativo",                  detail: "drabrunaventura.com.br — site profissional com link-in-bio" },
          { label: "Google Meu Negócio", status: "warn", statusText: "Existe — não reivindicada", detail: "Ficha gerada automaticamente pelo Google. Não está sob controle da médica." },
          { label: "Doctoralia", status: "ok",   statusText: "Perfil ativo",           detail: "Avaliações presentes. Aparece nos resultados de busca." },
          { label: "Meta ADS", status: "no",     statusText: "Não investe",            detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",   statusText: "Não investe",            detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Coordenadora de pós-graduação na Fundação Altino Ventura (FAV) — posição acadêmica de liderança.",
          "Docente do Doutorado em Oftalmologia na UNIFESP em parceria com a FAV — credencial acadêmica mais alta do grupo.",
          "31.400 seguidores no Instagram, com frequência de publicação de aproximadamente 13 posts por mês (1 a cada 2 dias). Maior audiência e maior consistência de conteúdo do grupo.",
          "Subespecialidade em Catarata Pediátrica: área com pouquíssima concorrência no digital em Recife — nicho ideal para campanhas segmentadas.",
          "Site próprio ativo com link-in-bio estruturado — infraestrutura pronta para receber tráfego pago imediato."
        ]
      }
    },

    /* ── s5 — DR. BERNARDO CAVALCANTI ──────────────────── */
    {
      id: "s5-bernardo",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dr. Bernardo Cavalcanti",
        specialty: "Córnea · Cirurgia Refrativa · Catarata",
        city: "Recife",
        handle: "@bernardocavalcantimd",
        score: "7",
        tier: "a",
        channels: [
          { label: "Instagram", status: "ok",   statusText: "Ativo",                  detail: "4.066 seguidores · 830 posts · ~6-7 posts/mês · último em 10/jun/2026" },
          { label: "Site Próprio", status: "ok", statusText: "Ativo",                  detail: "drbernardocavalcanti.com — ativo com links e conteúdo." },
          { label: "Google Meu Negócio", status: "no", statusText: "Sem ficha própria", detail: "Não encontrada ficha individual no Google Maps." },
          { label: "Doctoralia", status: "ok",   statusText: "Perfil ativo",           detail: "Perfil completo com avaliações." },
          { label: "Meta ADS", status: "no",     statusText: "Não investe",            detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",   statusText: "Não investe",            detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Research Fellowship em Harvard Medical School / Massachusetts Eye and Ear (2011–2013) — diferencial único em todo o grupo. Credencial de peso internacional.",
          "Coordenador do Programa de Residência Médica e Chefe do Departamento de Córnea na FAV.",
          "830 posts publicados no Instagram — maior acervo de conteúdo do grupo. Todo esse histórico está disponível sem nenhum tráfego pago sobre ele.",
          "Menciona explicitamente o HOPE e a FAV na bio do Instagram — já alinhado institucionalmente à proposta.",
          "LinkedIn ativo — um dos poucos do grupo com presença profissional multiscanal."
        ]
      }
    },

    /* ── s6 — DR. KAIO SOARES ──────────────────────────── */
    {
      id: "s6-kaio",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dr. Kaio Soares",
        specialty: "Glaucoma · Catarata",
        city: "Recife",
        handle: "@oftalmodrkaio",
        score: "6",
        tier: "b",
        channels: [
          { label: "Instagram", status: "warn",  statusText: "Inativo há 71 dias",    detail: "4.252 seguidores · 160 posts · último post em 04/abr/2026. Antes disso, poucos posts desde dez/2025." },
          { label: "Site Próprio", status: "warn", statusText: "A verificar",           detail: "Não confirmado durante a auditoria. Requer verificação complementar." },
          { label: "Google Meu Negócio", status: "no", statusText: "Sem ficha própria", detail: "Não encontrada ficha individual no Google Maps." },
          { label: "Doctoralia", status: "warn",  statusText: "A verificar",           detail: "Presença no diretório a confirmar com verificação complementar." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",           detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",           detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "4.252 seguidores no Instagram — segunda maior audiência do grupo em Recife. Base construída organicamente, sem nenhum investimento em tráfego.",
          "WhatsApp de agendamento direto na bio do Instagram — o único médico do grupo com essa estrutura de conversão já configurada.",
          "Destaque 'Marcar Consulta' e 'HOPE Shoppings' no perfil — posicionamento institucional já incorporado de forma espontânea.",
          "O perfil está inativo há 71 dias: a audiência existe, mas o conteúdo parou. Retomada + tráfego pago = resultado imediato.",
          "Especialidade em Glaucoma atinge público preventivo, diferente dos perfis cirúrgicos — segmentação de campanha específica necessária."
        ]
      }
    },

    /* ── s7 — DRA. MICHELLE GANTOIS ────────────────────── */
    {
      id: "s7-michelle",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dra. Michelle Gantois",
        specialty: "Retina Cirúrgica · Vítreo · Catarata",
        city: "Recife",
        handle: "@dramichellegantois",
        score: "4",
        tier: "c",
        channels: [
          { label: "Instagram", status: "warn",  statusText: "Frequência baixa",      detail: "2.582 seguidores · 227 posts · ~2 posts/mês · último em 26/mai/2026 (19 dias sem postar)." },
          { label: "Site Próprio", status: "no",  statusText: "Não encontrado",        detail: "Sem site profissional identificado. Gap a ser preenchido." },
          { label: "Google Meu Negócio", status: "no", statusText: "Sem ficha própria", detail: "Não encontrada ficha individual no Google Maps." },
          { label: "Doctoralia", status: "ok",    statusText: "Perfil ativo",          detail: "Perfil presente em múltiplas cidades." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",           detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",           detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Especialista em Retina Cirúrgica e Vítreo — a única do grupo com esse foco. Diferencial clínico relevante e com demanda crescente.",
          "Membro da EURETINA (Sociedade Europeia de Retina) — credencial internacional que diferencia a médica no mercado regional.",
          "Participou do 46º BRAVS em São Paulo (congresso de retina) — conteúdo de atualização que reforça autoridade técnica.",
          "Instagram com 227 posts e destaques organizados (Retina/Vítreo, Catarata, eventos) — perfil com estrutura, mas frequência insuficiente.",
          "Ausência de site próprio e Google Meu Negócio são os principais gaps a corrigir para ampliar captação orgânica."
        ]
      }
    },

    /* ── s8 — DRA. DANIELA RAPOSO ──────────────────────── */
    {
      id: "s8-daniela",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dra. Daniela Raposo",
        specialty: "Glaucoma · Glaucoma Infantil · Catarata",
        city: "Recife",
        handle: "@dra.danielaraposo",
        score: "2",
        tier: "d",
        channels: [
          { label: "Instagram", status: "warn",  statusText: "Praticamente inativo",  detail: "419 seguidores · apenas 6 posts desde a criação do perfil · último em 10/jun/2026." },
          { label: "Site Próprio", status: "no",  statusText: "Não encontrado",        detail: "Sem site profissional identificado." },
          { label: "Google Meu Negócio", status: "no", statusText: "Sem ficha própria", detail: "Não encontrada ficha individual no Google Maps." },
          { label: "Doctoralia", status: "ok",    statusText: "Perfil ativo",          detail: "Aparece com registros tanto em Recife quanto em São Paulo. Confirmar cidade atual." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",           detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",           detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Mestre em Oftalmologia — credencial acadêmica forte que ainda não foi comunicada em nenhum canal digital.",
          "Especialista em Glaucoma Infantil: subespecialidade complementar à Dra. Bruna Ventura (Catarata Pediátrica) — os dois perfis pediátricos do grupo.",
          "Instagram com apenas 6 posts no total — perfil recém-criado ou praticamente inativo desde a criação.",
          "Por partir do zero, não há vícios de posicionamento a corrigir. É o maior potencial de crescimento percentual do grupo.",
          "Seguida por @oftalmodrkaio (colega do HOPE) no Instagram — confirma vínculo com a instituição."
        ],
        alert: "O perfil no Doctoralia apresenta registros com endereços em Recife e em São Paulo. Confirmar com a diretoria se a Dra. Daniela atua exclusivamente na unidade Recife antes de iniciar qualquer estratégia de captação local."
      }
    },

    /* ── s9 — DR. VASCO BRAVO FILHO ────────────────────── */
    {
      id: "s9-vasco",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dr. Vasco Bravo Filho",
        specialty: "A confirmar com o HOPE",
        city: "Recife",
        handle: "@vascobravofilho",
        score: "2",
        tier: "d",
        channels: [
          { label: "Instagram", status: "warn",  statusText: "Perfil pessoal — sem posicionamento médico", detail: "786 seguidores · 124 posts · menos de 1 post/mês · último em 10/mai/2026 (35 dias)." },
          { label: "Site Próprio", status: "no",  statusText: "Não encontrado",        detail: "Sem site profissional identificado." },
          { label: "Google Meu Negócio", status: "no", statusText: "Sem ficha própria", detail: "Não encontrada ficha individual no Google Maps." },
          { label: "Doctoralia", status: "warn",  statusText: "Dois perfis — possível duplicata", detail: "Perfis duplicados podem fragmentar avaliações e confundir pacientes na busca." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",           detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",           detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "O Instagram @vascobravofilho é perfil pessoal: sem bio médica, sem CRM, sem menção ao HOPE, sem especialidade declarada.",
          "Ratio seguindo/seguidores invertido: seguindo 4.414 pessoas × apenas 786 seguidores — padrão característico de conta pessoal não gerenciada.",
          "Subespecialidade ainda não confirmada pela instituição — não comunicada em nenhum canal digital.",
          "Dois perfis no Doctoralia: possível duplicata que pode fragmentar avaliações e prejudicar a reputação online.",
          "Caso de construção de presença digital do zero — perfil profissional precisa ser criado ou o existente completamente reposicionado."
        ],
        alert: "O Dr. Vasco atua também no Oftalmocenter, clínica concorrente ao HOPE. É necessário alinhar com a diretoria qual será a estratégia de comunicação antes de qualquer ação de marketing que vincule o médico ao HOPE especificamente."
      }
    },

    /* ── s10 — DRA. EDILANA SÁ ─────────────────────────── */
    {
      id: "s10-edilana",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dra. Edilana Sá",
        specialty: "Cirurgia Refrativa · Catarata · Ceratocone · Córnea",
        city: "Caruaru",
        handle: "@draedilanasa",
        score: "6",
        tier: "b",
        channels: [
          { label: "Instagram", status: "warn",  statusText: "Frequência baixa",      detail: "3.240 seguidores · 232 posts · ~2 posts/mês · último em 10/mai/2026 (35 dias sem postar)." },
          { label: "Site Próprio", status: "ok",  statusText: "Ativo",                 detail: "draedilanasa.com — site profissional ativo." },
          { label: "Google Meu Negócio", status: "warn", statusText: "Existe — não reivindicada", detail: "4,0★ com apenas 1 avaliação. Ficha automática gerada pelo Google, não gerenciada." },
          { label: "Doctoralia", status: "warn",  statusText: "Duplicata identificada", detail: "Dois perfis: 'Edilana Sá' e 'Edilana Sá Ribeiro Campelo'. Precisa ser unificado." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",           detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",           detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Fellowship em Doenças Externas e Córnea pela FAV (2012–2014) — formação especializada de alto nível.",
          "A mais forte digitalmente do grupo de Caruaru: único médico da unidade com site próprio ativo e Instagram com histórico.",
          "Especialidade em Ceratocone: condição ocular de alta especificidade, com pouquíssima concorrência digital em Caruaru — nicho ideal para campanhas altamente segmentadas.",
          "WhatsApp de agendamento direto na bio do Instagram — estrutura de conversão já configurada.",
          "Google Meu Negócio com apenas 1 avaliação e sem gerenciamento: potencial de reputação local amplamente subaproveitado."
        ],
        alert: "Duplicata no Doctoralia (dois perfis com nomes ligeiramente diferentes: 'Edilana Sá' e 'Edilana Sá Ribeiro Campelo'). Essa divergência precisa ser resolvida antes de iniciar qualquer estratégia de gestão de reputação online, pois avaliações ficam fragmentadas entre os dois cadastros."
      }
    },

    /* ── s11 — DR. MANOEL PORTO ────────────────────────── */
    {
      id: "s11-manoel",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dr. Manoel Porto",
        specialty: "Glaucoma · Catarata",
        city: "Caruaru",
        handle: null,
        score: "1",
        tier: "d",
        channels: [
          { label: "Instagram", status: "no",    statusText: "Sem perfil profissional", detail: "O @ @manoel_porto no Instagram pertence a outra pessoa (conta pessoal privada). Dr. Manoel não tem perfil médico." },
          { label: "Site Próprio", status: "no",  statusText: "Não encontrado",          detail: "Sem site profissional identificado em nenhuma busca." },
          { label: "Google Meu Negócio", status: "ok", statusText: "Ativo — 5,0★ (7 avaliações)", detail: "A ficha mais bem avaliada do grupo no Google. Possivelmente já gerenciada pelo próprio médico." },
          { label: "Doctoralia", status: "ok",    statusText: "Perfil ativo",            detail: "Cadastrado como Manoel Affonso Porto — perfil em Caruaru." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",             detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",             detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Preceptor cirúrgico na Fundação Altino Ventura (FAV) — envolvimento ativo na formação de novos oftalmologistas.",
          "Coordenador de Cirurgias na UPAE Caruaru — cargo de liderança institucional no sistema público.",
          "Especialização e Subespecialização em Glaucoma pela FAV (2011) — credencial técnica sólida.",
          "Google Meu Negócio com 5,0★ e 7 avaliações — a ficha mais bem avaliada do grupo no Google, o que indica que pacientes satisfeitos já deixam avaliações espontâneas.",
          "Construção de presença digital do zero: sem Instagram profissional, sem site. Mas a base de confiança (GMB 5★) está construída."
        ],
        alert: "Atenção: o @ @manoel_porto no Instagram pertence a uma conta pessoal privada de outra pessoa — não é o Dr. Manoel Porto. O médico não possui perfil profissional na plataforma. O Dr. Manoel também atua na Neo Oftalmologia em Caruaru, no mesmo endereço da Dra. Edilana Sá."
      }
    },

    /* ── s12 — DR. RENATO LIRA ─────────────────────────── */
    {
      id: "s12-renato",
      type: "doctorDetail",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        name: "Dr. Renato Lira",
        specialty: "Catarata · Descolamento de Retina · Cirurgia Ocular",
        city: "Caruaru",
        handle: null,
        score: "1",
        tier: "d",
        channels: [
          { label: "Instagram", status: "no",    statusText: "Sem perfil próprio",     detail: "Aparece apenas como menção no perfil da Visiomax (@visio.max). Sem Instagram médico individual." },
          { label: "Site Próprio", status: "no",  statusText: "Não encontrado",         detail: "Sem site profissional individual identificado." },
          { label: "Google Meu Negócio", status: "warn", statusText: "Existe — não reivindicada individualmente", detail: "5,0★ com 5 avaliações. Ficha no endereço da Visiomax, não vinculada ao HOPE." },
          { label: "Doctoralia", status: "ok",    statusText: "Perfil ativo",           detail: "Cadastrado como Renato José Lira Ferreira — perfil em Caruaru." },
          { label: "Meta ADS", status: "no",      statusText: "Não investe",            detail: "Confirmado via Biblioteca de Anúncios do Meta em 14/jun/2026." },
          { label: "Google ADS", status: "no",    statusText: "Não investe",            detail: "Confirmado via Apify em 14/jun/2026." }
        ],
        bullets: [
          "Graduação em Medicina pela UFPE (1990) — mais de 30 anos de carreira. Perfil mais sênior do grupo.",
          "Mestrado em Ciências Biológicas / Fisiologia pela UFPE (2004) — formação acadêmica complementar.",
          "Diretor Médico da Visiomax — clínica oftalmológica própria em funcionamento ativo em Caruaru.",
          "Foco em Catarata por Facoemulsificação e Descolamento de Retina — especialidades cirúrgicas de alta complexidade.",
          "Google Meu Negócio com 5,0★ (5 avaliações) — mas a ficha está vinculada à Visiomax, não ao HOPE."
        ],
        alert: "O Dr. Renato Lira é Diretor Médico da Visiomax, clínica oftalmológica própria em Caruaru. Essa dupla atuação (HOPE + clínica própria concorrente) é o principal fator de risco de não adesão ao programa de marketing digital. É necessário alinhar com a diretoria antes de incluí-lo em qualquer estratégia vinculada ao HOPE."
      }
    },

    /* ── s13 — SWOT ────────────────────────────────────────── */
    {
      id: "s13-swot",
      type: "swot",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        title: "ANÁLISE SWOT",
        subtitle: "Diagnóstico estratégico baseado nos 9 médicos auditados · Junho 2026",
        strengths: [
          "Credenciais internacionais únicas: Harvard Medical School, UNIFESP, EURETINA, FAV",
          "Dra. Bruna Ventura: maior audiência (31.400) e maior frequência de posts do grupo",
          "Subespecialidades de baixíssima concorrência digital no Nordeste (Ceratocone, Catarata Pediátrica, Retina Cirúrgica)",
          "3 médicos com site profissional e WhatsApp de agendamento já configurados",
          "Dr. Manoel Porto: GMB 5★ com 7 avaliações — base de confiança local começando a ser construída"
        ],
        weaknesses: [
          "Score médio do grupo: 4,1/10 — potencial digital amplamente subaproveitado",
          "0 de 9 médicos com qualquer investimento em tráfego pago (Meta ADS ou Google ADS)",
          "6 de 9 médicos sem site profissional ativo",
          "Google Meu Negócio: nenhum gerenciado ativamente — fichas automáticas sem controle",
          "5 médicos com Instagram inativo ou frequência abaixo de 2 posts por mês",
          "2 médicos sem nenhuma presença no Instagram (Dr. Manoel e Dr. Renato)"
        ],
        opportunities: [
          "Baixa concorrência digital qualificada em oftalmologia no Nordeste — mercado ainda com margem de crescimento e diferenciação.",
          "Caruaru praticamente inexplorado digitalmente: apenas 2 médicos com qualquer presença",
          "Base de 9 médicos que podem receber tráfego pago",
          "Credenciais internacionais nunca comunicadas = diferencial competitivo imediato e gratuito",
          "Subespecialidades cirúrgicas de alta demanda (Catarata, Glaucoma Infantil) sem players digitais locais",
          "Google Meu Negócio: alto potencial de captação local via avaliações e SEO de mapa"
        ],
        threats: [
          "Médicos com atuação dupla (Oftalmocenter, Visiomax) podem não aderir ao programa",
          "Inconsistências cadastrais (duplicatas Doctoralia, @ errado do Dr. Manoel) exigem resolução antes do início",
          "Concorrentes locais podem iniciar digitalização antes do HOPE e ocupar o espaço",
          "Dependência de adesão individual dos médicos: sem engajamento do médico, conteúdo perde autenticidade"
        ]
      }
    },

    /* ── s14 — PROPOSTA: O QUE ESTÁ INCLUÍDO ───────────────── */
    {
      id: "s14-proposta-servicos",
      type: "valueStack",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        eyebrow: "PROGRAMA COMPLETO · 9 MÉDICOS · RECIFE & CARUARU",
        title: "O QUE ESTÁ INCLUÍDO",
        items: [
          {
            icon: "ph-instagram-logo",
            title: "Gestão de Redes Sociais",
            description: "Posts por mês · planejamento editorial por especialidade · criação de roteiro, legenda e CTA · publicação gerenciada"
          },
          {
            icon: "ph-article",
            title: "Produção de Conteúdo Médico",
            description: "Roteiros por subespecialidade · linguagem acessível ao paciente · destaques organizados no perfil · alinhamento com agenda do médico"
          },
          {
            icon: "ph-chart-line-up",
            title: "Gestão de Tráfego Pago",
            description: "Meta ADS meses 1 e 2 · Google ADS (caso médico tenha site) fase de aprendizado · R$ 700 por médico · cobrado separadamente. A partir do 3º mês mínimo R$ 1.000 por médico."
          },
          {
            icon: "ph-map-pin",
            title: "Google Meu Negócio",
            description: "Reivindicação, criação e otimização da ficha · gestão ativa de avaliações · fotos e descrição profissional · posicionamento no Google Maps"
          },
          {
            icon: "ph-chart-bar",
            title: "Relatório Mensal de Performance",
            description: "Dashboard de alcance, engajamento, cliques e agendamentos · reunião mensal de resultados · ajuste estratégico por médico"
          }
        ],
        totalLabel: "PRESTAÇÃO DO SERVIÇO · 9 MÉDICOS (R$ 3.200 / médico)",
        totalValue: "R$ 28.800 / mês",
        traffic: {
          label: "SUGESTÃO DE INVESTIMENTO EM TRÁFEGO PAGO",
          note: "Optativo — valor e escolha definidos pelo cliente",
          rows: [
            { period: "Meses 1 e 2", value: "R$ 700 / médico / mês" },
            { period: "A partir do mês 3", value: "R$ 1.000+ / médico / mês" }
          ]
        }
      }
    },

    /* ── s15 — CRONOGRAMA ───────────────────────────────────── */
    {
      id: "s15-cronograma",
      type: "roadmap",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        eyebrow: "PROGRAMA COMPLETO · 9 MÉDICOS",
        title: "CRONOGRAMA DE RESULTADO",
        periods: [
          {
            period: "Mês 1 – 2",
            label: "Setup & Posicionamento",
            detail: "Criação e reestruturação dos perfis · primeiros conteúdos publicados · identidade visual aplicada · Google Meu Negócio ativado. Sem meta de conversão em escala."
          },
          {
            period: "Mês 3",
            label: "Início do Tráfego Pago",
            detail: "Meta ADS e Google ADS ativos · alinhamento de meta mensal por médico · primeiros leads qualificados rastreados.",
            highlight: true
          },
          {
            period: "Mês 4 – 6",
            label: "Consistência de Resultado",
            detail: "Padrão de conversão estabelecido · acompanhamento e análise dos leads · otimização de campanha com dados reais."
          },
          {
            period: "Mês 6+",
            label: "ROI Visível",
            detail: "Otimização contínua baseada em dados acumulados · escala do que performa · relatório executivo consolidado."
          }
        ],
        metrics: [
          {
            group: "Por médico",
            icon: "ph-user",
            items: [
              "Alcance qualificado mensal",
              "Leads gerados — cliques em WhatsApp e agendamentos atribuídos ao digital",
              "Crescimento de seguidores (indicador secundário)",
              "Avaliações no Google — quantidade e nota"
            ]
          },
          {
            group: "Para o hospital",
            icon: "ph-buildings",
            items: [
              "Relatório executivo consolidado dos 9 perfis"
            ]
          }
        ]
      }
    },

    /* ── s16 — PRÓXIMOS PASSOS / PARCERIA ─────────────────── */
    {
      id: "s16-parceria",
      type: "outro",
      animation: { enter: "zoomIn", leave: "zoomOut" },
      content: {
        lines: [
          { text: "PRONTOS PARA", style: "normal" },
          { text: "CONSTRUIR JUNTOS", style: "cyan", inline: false }
        ],
        fontSize: "7vw",
        cta: "Log Digital × HOPE — Marketing Médico Especializado · Recife & Caruaru · Jun/2026"
      }
    }

  ]
};
