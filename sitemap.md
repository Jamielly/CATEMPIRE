<div align="center">

# Mapa do Site (Sitemap) — Cat Empire Doméstica

### Todas as páginas, hierarquia e fluxo de navegação

![Tipo](https://img.shields.io/badge/documento-sitemap-blueviolet)
![Status](https://img.shields.io/badge/status-vivo%20(atualiz%C3%A1vel)-yellow)

</div>

---

## Sumário

- [Contexto do Documento](#-contexto-do-documento)
- [Lista Completa de Páginas](#-lista-completa-de-páginas)
- [Hierarquia do Site](#-hierarquia-do-site)
- [Fluxo de Navegação Principal](#-fluxo-de-navegação-principal)
- [Fluxos de Navegação Secundários](#-fluxos-de-navegação-secundários)
- [Considerações de Navegação Mobile](#-considerações-de-navegação-mobile)
- [Páginas Futuras (Roadmap)](#-páginas-futuras-roadmap)

---

## Contexto do Documento

Este documento mapeia **todas as páginas existentes (ou previstas) no site**, sua hierarquia de organização e os principais caminhos que um visitante pode percorrer durante a navegação. Ele serve como referência para desenvolvedores, designers e para quem for criar novos conteúdos, garantindo que a estrutura de navegação permaneça coerente à medida que o site cresce.

> 💡 Este documento deve ser lido em conjunto com a [Arquitetura da Informação](./information-architecture.md), que detalha *como* o conteúdo dentro de cada página é organizado.

---

## Lista Completa de Páginas

| # | Página | Rota Sugerida | Objetivo Principal | Prioridade |
|---|---|---|---|---|
| 1 | 🏠 Home | `/` | Primeira impressão, apresentação geral e direcionamento para as demais seções. | 🔴 Essencial |
| 2 | 🐱 Sobre | `/sobre` | Contar a história da empresa e reforçar credibilidade. | 🔴 Essencial |
| 3 | 🧾 Serviços | `/servicos` | Detalhar cada serviço oferecido (hospedagem, cuidados, etc.). | 🔴 Essencial |
| 4 | 💎 Diferenciais | `/diferenciais` (ou seção dentro da Home) | Comunicar vantagens competitivas. | 🟡 Importante |
| 5 | 💬 Depoimentos | `/depoimentos` (ou seção dentro da Home) | Gerar prova social e confiança. | 🟡 Importante |
| 6 | ❓ FAQ | `/faq` | Responder dúvidas recorrentes dos visitantes. | 🔴 Essencial |
| 7 | 📩 Contato | `/contato` | Converter visitantes em leads via formulário. | 🔴 Essencial |
| 8 | 📰 Blog *(futuro)* | `/blog` | Atrair tráfego orgânico via SEO e educar o público (persona Beatriz). | 🟢 Futuro |
| 9 | 📅 Agendamento *(futuro)* | `/agendamento` | Permitir marcação de serviços online. | 🟢 Futuro |
| 10 | 👤 Área do Cliente *(futuro)* | `/minha-conta` | Login e gerenciamento de agendamentos/histórico do cliente. | 🟢 Futuro |
| 11 | 🛠 Painel Administrativo *(futuro)* | `/admin` | Gerenciamento interno de conteúdo e agendamentos. | 🟢 Futuro |

> 🔴 Essencial = necessário para o lançamento do site (MVP) · 🟡 Importante = agrega valor significativo, mas pode ser incorporado como seção de outra página no MVP · 🟢 Futuro = previsto no roadmap, não faz parte da primeira versão.

---

## Hierarquia do Site

A hierarquia representa como as páginas se relacionam entre si em termos de navegação e organização lógica:

```mermaid
graph TD
    Home["Home"]

    Home --> Sobre["Sobre"]
    Home --> Servicos["Serviços"]
    Home --> Diferenciais["Diferenciais"]
    Home --> Depoimentos["Depoimentos"]
    Home --> FAQ["FAQ"]
    Home --> Contato["Contato"]

    Home -.futuro.-> Blog["Blog"]
    Home -.futuro.-> Agendamento["Agendamento"]
    Home -.futuro.-> AreaCliente["Área do Cliente"]
    AreaCliente -.futuro.-> Admin["Painel Administrativo"]

    Servicos --> Contato
    Diferenciais --> Contato
    Depoimentos --> Contato
    FAQ --> Contato
```

> 📌 **Leitura do diagrama:** observe que praticamente todas as páginas convergem para **Contato** — isso é intencional, já que o objetivo final de negócio é a conversão em lead, conforme definido no [Product Vision](./product-vision.md).

---

## Fluxo de Navegação Principal

Este é o caminho mais comum esperado para um novo visitante, do primeiro acesso até o contato:

```mermaid
flowchart LR
    A([Visitante chega<br/>ao site]) --> B[/Home/]
    B --> C{O que o visitante<br/>busca?}
    C -->|Quer conhecer<br/>a empresa| D[/Sobre/]
    C -->|Quer saber<br/>os serviços| E[/Serviços/]
    C -->|Tem dúvidas| F[/FAQ/]
    D --> G[/Contato/]
    E --> G
    F --> G
    G --> H([Formulário<br/>enviado ✅])
```

---

## Fluxos de Navegação Secundários

Além do fluxo principal, existem caminhos alternativos importantes de se mapear:

### Fluxo de retorno (visitante indeciso)

```mermaid
flowchart LR
    A[/Serviços/] --> B[/Depoimentos/]
    B --> C[/Diferenciais/]
    C --> D{Ficou<br/>convencido?}
    D -->|Sim| E[/Contato/]
    D -->|Não| F[/FAQ/]
    F --> D
```

Esse fluxo é especialmente relevante para personas mais cautelosas, como **Mariana** e **Eduardo** (ver [Personas](./personas.md)), que tendem a validar a credibilidade da empresa antes de avançar.

### Fluxo educativo (futuro, via Blog)

```mermaid
flowchart LR
    A([Busca orgânica<br/>no Google]) --> B[/Blog/]
    B --> C[/FAQ/]
    C --> D[/Serviços/]
    D --> E[/Contato/]
```

Este fluxo representa a jornada de topo de funil, típica da persona **Beatriz**, e reforça a importância estratégica do Blog no roadmap de SEO.

---

## Considerações de Navegação Mobile

Como a maior parte do público acessa via smartphone (ver [Product Vision](./product-vision.md)), o mapa de navegação mobile segue as seguintes diretrizes:

- O **menu principal** deve ser condensado em um menu hambúrguer, priorizando os itens essenciais (`Home`, `Serviços`, `FAQ`, `Contato`).
- O **botão de Contato/CTA** deve estar sempre acessível, preferencialmente fixo (sticky) no topo ou rodapé da tela.
- Seções como `Diferenciais` e `Depoimentos`, quando não forem páginas próprias, devem ser **âncoras de rolagem** dentro da Home, acessíveis também pelo menu.

---

## Páginas Futuras (Roadmap)

As páginas abaixo não fazem parte da primeira versão do site, mas já estão previstas na hierarquia para facilitar a expansão futura sem retrabalho estrutural:

| Página Futura | Depende de | Observação |
|---|---|---|
| Blog | Estratégia de conteúdo/SEO definida | Also referenciado no roadmap técnico do README. |
| Agendamento | Integração com sistema de agenda/backend | Deve reduzir o volume de contatos manuais via formulário. |
| Área do Cliente | Sistema de autenticação (login) | Pré-requisito para o Painel Administrativo. |
| Painel Administrativo | Área do Cliente + backend de gerenciamento | Uso interno da equipe da Cat Empire Doméstica. |

---

<div align="center">

*Sempre que uma nova página for adicionada ao site, este documento deve ser atualizado antes da implementação, garantindo consistência entre planejamento e desenvolvimento.*

</div>
