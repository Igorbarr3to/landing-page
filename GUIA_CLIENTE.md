# Guia do Cliente – Gerenciamento da Landing Page

Este documento contém todas as instruções necessárias para que você ou sua equipe possam **atualizar textos, preços e imagens da landing page de forma autônoma**, sem a necessidade de editar códigos complexos.

---

## 🧭 Visão Geral

Toda a configuração do site é controlada por um único arquivo:

```
content.json
```

### ⚠️ Regra de Ouro

Ao editar este arquivo:

- **Altere apenas o texto que está dentro das aspas** (`"texto aqui"`).
- **Não remova vírgulas**, chaves `{}` ou colchetes `[]`.
- Qualquer erro de sintaxe pode fazer o site parar de funcionar.

---

## 1. Topo do Site (Seção Hero)

Esta é a primeira seção exibida ao visitante. Ela é fundamental para causar uma boa primeira impressão.

**Localização no arquivo:**
```json
"hero"
```

**Campos editáveis:**

- `headline` – Título principal (destaque maior)
- `subheadline` – Subtítulo explicativo
- `ctaText` – Texto do botão principal (ex: "Começar Agora")
- `ctaLink` – Destino do botão (ex: `#planos` ou um link externo)

---

## 2. Como Funciona (Passos)

Seção explicativa composta por **3 passos numerados**.

**Localização no arquivo:**
```json
"steps"
```

Cada passo contém:

- `step` – Número ou ícone do passo (ex: `"1"`, `"2"`)
- `title` – Título curto do passo
- `desc` – Descrição breve (1 ou 2 linhas)

---

## 3. Diferenciais (Features)

Lista de benefícios exibidos com ícones de **check (✅)**.

**Localização no arquivo:**
```json
"features"
```

Campos editáveis:

- `title` – Nome do diferencial
- `desc` – Explicação do benefício

---

## 4. Planos e Preços

Controla os **cards de venda** da landing page.

**Localização no arquivo:**
```json
"pricing"
```

### Configurações de cada plano

- `name` – Nome do plano (ex: Básico, Pro)
- `price` – Valor exibido (ex: `"R$99/mês"`)
- `desc` – Descrição do público-alvo
- `btnText` – Texto do botão de ação

### ⭐ Destaque Visual

Para destacar um plano (geralmente o do meio):

```json
"highlight": true
```

Isso fará com que o card fique maior e com cor diferenciada.

### Lista de Funcionalidades do Plano

Dentro de `features`:

- `included: true` → item incluso (✅)
- `included: false` → item não incluso (❌ cinza)

---

## 5. Prova Social (Logos e Segurança)

**Localização no arquivo:**
```json
"socialProof"
```

### Logos de Parceiros

- Campo: `companies`
- Insira links (URLs) para as imagens dos logotipos

### Selos de Segurança

- Campo: `securityBadges`
- É possível alterar texto e ícones
- Emojis são permitidos (🔒 🛡️ ✅)

---

## 6. Perguntas Frequentes (FAQ)

**Localização no arquivo:**
```json
"faq"
```

Para cada item:

- `question` – Pergunta
- `answer` – Resposta

💡 Você pode **copiar e colar blocos inteiros** para adicionar novas perguntas.

---

## 🖼️ Guia de Imagens

As imagens podem ser trocadas de duas formas:

- Substituindo o arquivo na pasta do projeto
- Alterando o caminho (URL) no `content.json`

---

### A. Imagem de Destaque (Hero)

Imagem principal exibida ao lado do título inicial.

- **Pasta:** `/assets/images/`
- **Campo no JSON:** `image` dentro de `hero`
- **Tamanho recomendado:** `900x512px` (proporção 16:9)
- **Formato:** JPG ou PNG
- **Peso ideal:** abaixo de 200kb

---

### B. Logos de Empresas

- **Altura fixa:** 50px
- **Largura:** proporcional ao logo (ex: 150x50px)
- **Formato recomendado:** PNG transparente ou SVG

---

### C. Ícones do Sistema

Os ícones usados nos planos são arquivos fixos.

- **Local:** `/assets`
- **Arquivos:**
  - `check.svg`
  - `x.svg`

🔁 Para trocar os ícones, basta substituir os arquivos mantendo **exatamente o mesmo nome**.

---

## ⚠️ Dicas Finais

1. **Backup:** Antes de alterações grandes, salve uma cópia do `content.json` original.
2. **Sintaxe:** Atenção redobrada com aspas e vírgulas.
3. **Problemas:** Se o site ficar em branco, valide o JSON.
4. **Atualização:** Após salvar o arquivo, basta recarregar a página no navegador.

---

✅ Este README foi pensado para permitir manutenção rápida, segura e sem dependência técnica.

