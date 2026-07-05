# CATEMPIRE

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-xzrz5s8n)

<div align="center">

# Documentação de Produto — Cat Empire Doméstica

### Índice central da documentação estratégica e estrutural do projeto

![Tipo](https://img.shields.io/badge/documento-índice-blueviolet)
![Status](https://img.shields.io/badge/status-vivo%20(atualiz%C3%A1vel)-yellow)

</div>

---

## Sumário

- [Sobre esta Documentação](#-sobre-esta-documentação)
- [Documentos Disponíveis](#-documentos-disponíveis)
- [Como os Documentos se Relacionam](#-como-os-documentos-se-relacionam)
- [Guia de Leitura por Perfil](#-guia-de-leitura-por-perfil)
- [Como Manter esta Documentação Atualizada](#-como-manter-esta-documentação-atualizada)

---

## Sobre esta Documentação

Este conjunto de documentos reúne toda a base **estratégica e estrutural** do projeto **Cat Empire Doméstica** — a plataforma web institucional da empresa. Diferente do `README.md` técnico do código-fonte (que explica *como rodar o projeto*), esta suíte de documentos explica **por que o produto existe, para quem ele é feito e como sua informação é organizada**.

> 💡 Pense nesta documentação como a "fonte da verdade" do produto: sempre que houver dúvida sobre uma decisão de conteúdo, público ou estrutura do site, ela deve ser consultada — e atualizada — antes de qualquer nova implementação.

---

## Documentos Disponíveis

| Documento | O que Você Encontra Nele | Quando Consultar |
|---|---|---|
| [**Product Vision**](./product-vision.md) | Problema que o produto resolve, público-alvo, proposta de valor e diferenciais competitivos. | Ao definir prioridades, novas funcionalidades ou mensagens de marketing. |
| [**Personas**](./personas.md) | Perfis detalhados dos usuários (Mariana, Rafael, Beatriz e Eduardo), suas necessidades e jornadas no site. | Ao criar conteúdo, testar usabilidade ou tomar decisões de tom de voz. |
| [**Mapa do Site (Sitemap)**](./sitemap.md) | Lista completa de páginas, hierarquia entre elas e fluxos de navegação. | Ao adicionar uma nova página ou revisar a navegação existente. |
| [**Arquitetura da Informação**](./information-architecture.md) | Estrutura de menus, categorias de conteúdo e organização interna de cada página. | Ao criar um novo menu, seção ou padronizar nomenclatura. |

> A documentação **técnica** de instalação, stack e execução do projeto permanece no [`README.md`](./README.md) principal do repositório de código.

---

## Como os Documentos se Relacionam

Os quatro documentos formam uma cadeia lógica, do **estratégico** para o **estrutural**:

```mermaid
graph TD
    PV["Product Vision<br/>(por que e para quem)"] --> P["👥 Personas<br/>(quem, especificamente)"]
    P --> SM["Sitemap<br/>(quais páginas e como se conectam)"]
    SM --> IA["Arquitetura da Informação<br/>(como o conteúdo é organizado dentro de cada página)"]
```

Ou seja: primeiro entendemos **por que** o produto existe e **para quem** ele é feito (Product Vision e Personas). Só então definimos **quais páginas** o site precisa ter para atender essas necessidades (Sitemap) e, finalmente, **como organizar o conteúdo** dentro de cada uma delas (Arquitetura da Informação).

---

## Guia de Leitura por Perfil

Dependendo do seu papel no projeto, recomenda-se uma ordem de leitura diferente:

| Perfil | Ordem de Leitura Recomendada |
|---|---|
| **Designer / UX** | Personas → Sitemap → Arquitetura da Informação |
| **Desenvolvedor(a)** | Sitemap → Arquitetura da Informação → README técnico (código) |
| **Marketing / Conteúdo** | Product Vision → Personas → Arquitetura da Informação |
| **Stakeholder / Negócio** | Product Vision → Sitemap |

---

## Como Manter esta Documentação Atualizada

Para que esta documentação continue sendo confiável ao longo do tempo, recomenda-se:

1. **Atualizar o Product Vision** sempre que houver mudança de estratégia de negócio, novos concorrentes relevantes ou reposicionamento de marca.
2. **Revisar as Personas** periodicamente com base em feedback real de clientes e dados do Analytics (ver seção de Analytics no README técnico).
3. **Atualizar o Sitemap** *antes* de qualquer nova página ser desenvolvida — não depois.
4. **Ajustar a Arquitetura da Informação** sempre que um novo menu, categoria ou padrão de nomenclatura for introduzido.

> ✅ Regra prática: **nenhuma mudança estrutural relevante deve ir para produção sem antes ser refletida nesta documentação.**

---

<div align="center">

🐾 *Uma documentação viva é o que garante que o produto cresça com consistência — sem perder de vista por que ele existe.* 🐾

</div>