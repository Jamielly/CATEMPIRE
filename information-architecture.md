<div align="center">

# Arquitetura da Informação — Cat Empire Doméstica

### Menus, categorias e estrutura de conteúdo

![Tipo](https://img.shields.io/badge/documento-arquitetura%20da%20informa%C3%A7%C3%A3o-blueviolet)
![Status](https://img.shields.io/badge/status-vivo%20(atualiz%C3%A1vel)-yellow)

</div>

---

## Sumário

- [Contexto do Documento](#-contexto-do-documento)
- [Estrutura do Menu Principal](#-estrutura-do-menu-principal)
- [Estrutura do Rodapé (Footer)](#-estrutura-do-rodapé-footer)
- [Categorização de Conteúdo](#-categorização-de-conteúdo)
- [Estrutura Detalhada por Página](#-estrutura-detalhada-por-página)
- [Hierarquia de Títulos (SEO/Semântica)](#-hierarquia-de-títulos-seosemântica)
- [Taxonomia e Nomenclatura](#-taxonomia-e-nomenclatura)
- [Princípios de Organização](#-princípios-de-organização)

---

## Contexto do Documento

Enquanto o [Mapa do Site](./sitemap.md) define **quais páginas existem** e **como elas se conectam**, este documento define **como o conteúdo é organizado dentro de cada página** — ou seja, a lógica de categorias, menus, rótulos e hierarquia de informação que orienta tanto o usuário quanto os mecanismos de busca.

> 💡 Uma boa Arquitetura da Informação é o que permite que um visitante encontre o que precisa **sem pensar** — a estrutura deve ser tão intuitiva que pareça óbvia.

---

## Estrutura do Menu Principal

O menu de navegação principal deve conter, prioritariamente, os itens essenciais definidos no MVP:

| Ordem | Item do Menu | Aponta para | Visibilidade |
|---|---|---|---|
| 1 | Início | `/` (Home) | Sempre visível |
| 2 | Sobre | `/sobre` ou âncora `#sobre` | Sempre visível |
| 3 | Serviços | `/servicos` ou âncora `#servicos` | Sempre visível |
| 4 | FAQ | `/faq` ou âncora `#faq` | Sempre visível |
| 5 | Contato | `/contato` ou âncora `#contato` | Sempre visível — destacado como botão (CTA) |
| 6 | Blog *(futuro)* | `/blog` | Adicionado somente após implementação |

### Regras de exibição

- O item **Contato** deve ser visualmente destacado (botão sólido ou com cor de destaque), diferenciando-se dos demais itens que podem ser links de texto simples.
- Em telas mobile, o menu deve colapsar em um ícone de **hambúrguer** (☰), mantendo a mesma ordem de prioridade.
- Itens de páginas futuras (Blog, Agendamento etc.) só devem ser adicionados ao menu **após** sua implementação, evitando links quebrados ou "em breve" que gerem frustração.

---

## Estrutura do Rodapé (Footer)

O rodapé complementa a navegação principal, reunindo informações institucionais e de contato:

| Bloco do Footer | Conteúdo |
|---|---|
| Identidade | Logo + breve slogan/tagline da empresa. |
| Navegação rápida | Links replicados do menu principal (Sobre, Serviços, FAQ, Contato). |
| Contato direto | Telefone, WhatsApp e/ou e-mail institucional. |
| Redes sociais | Ícones com links para Instagram, Facebook, etc. |
| Institucional | Aviso de direitos autorais e, se aplicável, links para política de privacidade. |

---

## Categorização de Conteúdo

O conteúdo do site pode ser organizado nas seguintes macro-categorias, cada uma com um objetivo comunicacional distinto:

```mermaid
graph TD
    Conteudo["📦 Conteúdo do Site"]

    Conteudo --> Institucional["Institucional<br/>(Quem somos)"]
    Conteudo --> Comercial["Comercial<br/>(O que oferecemos)"]
    Conteudo --> Confianca["Confiança<br/>(Por que confiar em nós)"]
    Conteudo --> Suporte["Suporte<br/>(Tirar dúvidas)"]
    Conteudo --> Conversao["Conversão<br/>(Como falar conosco)"]

    Institucional --> Sobre["Sobre a empresa"]
    Comercial --> Servicos["Serviços oferecidos"]
    Confianca --> Diferenciais["Diferenciais"]
    Confianca --> Depoimentos["Depoimentos"]
    Suporte --> FAQ["Perguntas Frequentes"]
    Conversao --> Formulario["Formulário de Contato"]
    Conversao --> CTA["Botões de Ação (CTA)"]
```

> 🎯 Essa categorização ajuda a garantir que **nenhuma seção do site fique sem propósito claro** — cada bloco de conteúdo deve responder a uma pergunta implícita do visitante.

---

## Estrutura Detalhada por Página

### Home

| Seção | Conteúdo Esperado | Propósito |
|---|---|---|
| Hero | Título de impacto + subtítulo + CTA principal | Capturar atenção imediata e comunicar a proposta de valor. |
| Sobre (resumo) | Breve apresentação institucional com link para "Saiba mais" | Gerar contexto sem sobrecarregar a Home. |
| Serviços (destaque) | Cards com os principais serviços | Direcionar rapidamente o visitante para o que ele busca. |
| Diferenciais | Lista ou ícones com os principais diferenciais | Reforçar motivos para confiar na empresa. |
| Depoimentos | Carrossel ou grid de depoimentos | Prova social. |
| CTA final | Chamada reforçada para contato | Última oportunidade de conversão antes do rodapé. |

### Sobre

| Seção | Conteúdo Esperado |
|---|---|
| História da empresa | Origem, motivação e propósito do negócio. |
| Missão, visão e valores *(opcional)* | Reforço institucional, se aplicável. |
| Equipe *(opcional)* | Apresentação de quem cuida dos animais, gerando confiança pessoal. |

### Serviços

| Seção | Conteúdo Esperado |
|---|---|
| Lista de serviços | Cada serviço com nome, descrição e, se possível, ícone ilustrativo. |
| Detalhamento por serviço | Explicação clara do que está incluso em cada serviço. |
| CTA por serviço | Botão de contato específico por serviço (ex: "Quero hospedagem"). |

### FAQ

| Seção | Conteúdo Esperado |
|---|---|
| Perguntas agrupadas por tema | Ex: "Sobre a hospedagem", "Sobre pagamento", "Sobre segurança". |
| Formato accordion | Pergunta visível, resposta expansível ao clique. |
| CTA de contingência | Ao final do FAQ, oferecer contato direto para dúvidas não cobertas. |

### Contato

| Seção | Conteúdo Esperado |
|---|---|
| Formulário | Nome, e-mail, telefone, mensagem (campos mínimos). |
| Canais alternativos | WhatsApp, telefone, e-mail institucional. |
| Endereço/localização *(se aplicável)* | Mapa incorporado, caso haja unidade física. |

---

## Hierarquia de Títulos (SEO/Semântica)

Para manter consistência semântica e favorecer o SEO (ver seção correspondente no README técnico), recomenda-se a seguinte hierarquia de títulos por página:

```
H1 → Título único da página (ex: "Cuidado e Hospedagem para Gatos com Amor e Profissionalismo")
 └── H2 → Título de cada seção principal (ex: "Nossos Serviços")
      └── H3 → Subtítulos dentro da seção (ex: "Hospedagem", "Cuidados Diários")
           └── H4 → Detalhes específicos, se necessário (uso pontual)
```

> ⚠️ **Regra importante:** cada página deve conter **apenas um H1**, correspondente ao seu título principal, evitando conflitos de hierarquia semântica que prejudicam tanto SEO quanto acessibilidade.

---

## Taxonomia e Nomenclatura

Para manter consistência de linguagem em todo o site, recomenda-se padronizar os seguintes termos:

| Termo Padronizado | Evitar Variações Como |
|---|---|
| **Hospedagem** | "Pensão", "Creche" (a menos que seja intencional para SEO local) |
| **Tutor(a)** | "Dono(a)" (tom mais alinhado ao cuidado responsável) |
| **Cuidados** | "Serviços gerais" (termo genérico demais) |
| **Fale Conosco / Contato** | Variações como "Contate-nos", "Entre em contato" — escolher **uma única forma** e usá-la de forma consistente nos CTAs |

> Esse cuidado com a nomenclatura está diretamente alinhado à identidade visual e verbal descrita na seção de Design do README, reforçando elegância e consistência também na escrita.

---

## Princípios de Organização

A Arquitetura da Informação deste projeto segue os seguintes princípios norteadores:

1. **Prioridade pela intenção do usuário** — a informação mais buscada (Serviços, FAQ, Contato) deve estar sempre a, no máximo, 2 cliques de distância de qualquer página.
2. **Consistência de rótulos** — o mesmo termo deve ser usado em menu, botões e conteúdo, evitando sinônimos que confundam o usuário (ex: não alternar entre "Fale Conosco" e "Contato" no mesmo site).
3. **Progressão lógica de confiança** — o conteúdo é disposto de forma a **construir confiança progressivamente**: apresentação → prova social → resolução de dúvidas → conversão.
4. **Escalabilidade** — a estrutura atual já contempla, na hierarquia, os pontos de extensão para páginas futuras (Blog, Agendamento, Área do Cliente), evitando retrabalho estrutural.

---

<div align="center">

*Este documento deve ser consultado antes da criação de qualquer novo menu, categoria ou página, garantindo que a experiência do usuário permaneça coerente à medida que o site evolui.*

</div>
