<div align="center">

# Personas — Cat Empire Doméstica

### Perfis de usuários, necessidades e jornadas

![Tipo](https://img.shields.io/badge/documento-personas-blueviolet)
![Status](https://img.shields.io/badge/status-vivo%20(atualiz%C3%A1vel)-yellow)

</div>

---

## Sumário

- [Contexto do Documento](#-contexto-do-documento)
- [Persona 1 — Mariana, a Viajante Ansiosa](#-persona-1--mariana-a-viajante-ansiosa)
- [Persona 2 — Rafael, o Profissional Ocupado](#-persona-2--rafael-o-profissional-ocupado)
- [Persona 3 — Beatriz, a Tutora de Primeira Viagem](#-persona-3--beatriz-a-tutora-de-primeira-viagem)
- [Persona 4 — Eduardo, o Tutor Premium](#️-persona-4--eduardo-o-tutor-premium)
- [Quadro Comparativo](#-quadro-comparativo)

---

## Contexto do Documento

As personas descritas abaixo representam **arquétipos de usuários reais** do site da Cat Empire Doméstica. Elas foram construídas com base nos segmentos de público identificados no documento de [Product Vision](./product-vision.md) e servem para orientar decisões de conteúdo, tom de voz, priorização de funcionalidades e testes de usabilidade.

> 💡 Cada persona é fictícia, mas representa um padrão real de comportamento, necessidade e contexto de uso identificado (ou hipotetizado) no público-alvo do negócio.

---

## Persona 1 — Mariana, a Viajante Ansiosa

<table>
<tr>
<td width="30%">

**Perfil**
- 34 anos
- Analista de marketing
- Tutora de 1 gato (Mel, 3 anos)
- Viaja a trabalho 1x por mês

</td>
<td>

**Objetivo principal**
Encontrar um lugar de confiança para deixar sua gata durante viagens, sem sentir culpa ou ansiedade.

**Frustrações**
- Já teve experiências ruins com hospedagens genéricas para pets.
- Sente-se culpada por "abandonar" a gata mesmo que temporariamente.
- Tem pouco tempo para pesquisar e comparar opções.

</td>
</tr>
</table>

### Necessidades

- Ver **evidências de cuidado real** (fotos, depoimentos, explicações do processo).
- Entender rapidamente **como funciona o processo de hospedagem**.
- Ter um canal de contato **rápido e responsivo**, idealmente próximo à data da viagem.

### Jornada no site

```mermaid
graph LR
    A[Busca no Google:<br/>'hospedagem para gatos'] --> B[Acessa a Home]
    B --> C[Lê seção de Serviços]
    C --> D[Verifica Depoimentos]
    D --> E[Consulta o FAQ]
    E --> F[Preenche formulário<br/>de contato]
    F --> G[Aguarda retorno<br/>via WhatsApp/e-mail]
```

> 📌 **Ponto crítico:** se a seção de depoimentos ou diferenciais não transmitir confiança rapidamente, Mariana abandona o site e busca outra opção — a decisão emocional acontece antes da racional.

---

## Persona 2 — Rafael, o Profissional Ocupado

<table>
<tr>
<td width="30%">

**Perfil**
- 29 anos
- Desenvolvedor de software
- Tutor de 2 gatos
- Rotina de home office intensa

</td>
<td>

**Objetivo principal**
Encontrar apoio recorrente para cuidados diários (não apenas hospedagem eventual), como visitas ou serviços contínuos.

**Frustrações**
- Falta de tempo para pesquisar detalhadamente.
- Prefere resolver tudo digitalmente, sem precisar ligar.
- Costuma abandonar sites lentos ou confusos.

</td>
</tr>
</table>

### Necessidades

- Navegação **extremamente rápida e objetiva**.
- Informações **escaneáveis** (tópicos, ícones, listas) em vez de textos longos.
- Preferência por **formulário digital** em vez de ligação telefônica.

### Jornada no site

```mermaid
graph LR
    A[Indicação de um amigo] --> B[Acessa direto a seção<br/>de Serviços via link]
    B --> C[Escaneia diferenciais<br/>rapidamente]
    C --> D[Vai direto ao<br/>formulário de contato]
    D --> E[Envia mensagem<br/>objetiva]
```

> 📌 **Ponto crítico:** Rafael não lê o site de forma linear — ele escaneia. Títulos claros, ícones e hierarquia visual são essenciais para reter sua atenção.

---

## Persona 3 — Beatriz, a Tutora de Primeira Viagem

<table>
<tr>
<td width="30%">

**Perfil**
- 24 anos
- Estudante universitária
- Adotou seu primeiro gato há 2 meses

</td>
<td>

**Objetivo principal**
Entender, de forma didática, quais cuidados um gato precisa e se a empresa pode ajudá-la nessa jornada de aprendizado.

**Frustrações**
- Não sabe exatamente que tipo de serviço precisa contratar.
- Tem medo de "fazer besteira" por inexperiência.
- Se sente insegura para fazer perguntas básicas.

</td>
</tr>
</table
### Necessidades

- Conteúdo com **linguagem acessível**, sem jargões técnicos.
- Uma seção de **FAQ abrangente**, que cubra dúvidas "básicas" sem julgamento.
- Sinais claros de que a empresa é **acolhedora e educativa**, não apenas comercial.

### Jornada no site

```mermaid
graph LR
    A[Pesquisa genérica:<br/>'como cuidar de gato'] --> B[Encontra o site<br/>via SEO/blog futuro]
    B --> C[Lê a seção Sobre]
    C --> D[Explora o FAQ<br/>extensivamente]
    D --> E{Dúvida foi<br/>resolvida?}
    E -->|Sim| F[Guarda o site<br/>para o futuro]
    E -->|Não| G[Envia dúvida<br/>pelo formulário]
```

> 📌 **Ponto crítico:** Beatriz é uma persona estratégica para o **Blog** e o **SEO** previstos no roadmap — ela representa o público de topo de funil, que ainda não está pronta para comprar, mas pode se tornar cliente fiel no futuro.

---

## Persona 4 — Eduardo, o Tutor Premium

<table>
<tr>
<td width="30%">

**Perfil**
- 45 anos
- Empresário
- Tutor de 3 gatos de raça
- Já contratou serviços pet premium antes

</td>
<td>

**Objetivo principal**
Contratar um serviço de alto padrão, com garantias claras de excelência e cuidado especializado.

**Frustrações**
- Já teve experiências decepcionantes com serviços "genéricos".
- Não se importa com preço, mas exige qualidade e profissionalismo evidentes.
- Avalia cuidadosamente a credibilidade da marca antes de decidir.

</td>
</tr>
</table>

### Necessidades

- Identidade visual e conteúdo que transmitam **sofisticação e profissionalismo**.
- Depoimentos de **outros clientes exigentes**.
- Clareza sobre **diferenciais concretos** frente a concorrentes premium.

### Jornada no site

```mermaid
graph LR
    A[Pesquisa comparativa:<br/>'melhor hospedagem para gatos premium'] --> B[Avalia identidade visual<br/>do site]
    B --> C[Lê Diferenciais<br/>com atenção]
    C --> D[Analisa Depoimentos<br/>criticamente]
    D --> E{Percebeu<br/>valor premium?}
    E -->|Sim| F[Realiza contato<br/>direto e formal]
    E -->|Não| G[Abandona e busca<br/>concorrente]
```

> 📌 **Ponto crítico:** Eduardo é o mais sensível a **detalhes de design e copywriting** — qualquer inconsistência visual ou textual pode ser interpretada como falta de profissionalismo.

---

## Quadro Comparativo

| Persona | Motivação Central | Maior Medo | Seção do Site Mais Relevante |
|---|---|---|---|
| Mariana | Tranquilidade durante viagens | Negligência com a gata | Depoimentos + FAQ |
| Rafael | Praticidade e agilidade | Perder tempo | Serviços + Formulário |
| Beatriz | Aprender a cuidar bem | Fazer algo errado por inexperiência | FAQ + Sobre |
| Eduardo | Qualidade e exclusividade | Serviço abaixo do esperado | Diferenciais + Depoimentos |

> 🎯 **Insight estratégico:** embora as motivações sejam diferentes, **Depoimentos** e **FAQ** aparecem como pontos de contato críticos para praticamente todas as personas — reforçando a prioridade dessas seções na Arquitetura da Informação do site.

---

<div align="center">

*Estas personas devem ser validadas e refinadas periodicamente com base em feedback real de clientes e dados de comportamento no site (Analytics).*

</div>
