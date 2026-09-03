# Automação de atendimento — WhatsApp · Hospital dos Animais

> Objetivo: acabar com o "atendimento lento". Responder na hora (mesmo fora do
> expediente), triar emergências e encaminhar agendamentos sem ninguém precisar
> digitar tudo do zero toda vez.

Número oficial: **(21) 96404-7262** · Fixo (emergência): (21) 4106-2887
Tom: acolhedor, direto, "tutor de pet" — nada de corporativês. Emojis com moderação (🐾 💚 🚨).

---

## Fase 1 — WhatsApp Business (grátis, começa hoje)

O app **WhatsApp Business** (diferente do WhatsApp comum) já traz as ferramentas
que resolvem a maior parte do problema. Nada disso tem custo nem precisa de programação.

### O que é realmente automático

| Recurso | O que faz | Automático? |
|---|---|---|
| **Mensagem de saudação** | Envia sozinha na 1ª mensagem de um novo contato (ou após 14 dias sem falar) | ✅ Sim |
| **Mensagem de ausência** | Envia sozinha quando escrevem fora do horário configurado | ✅ Sim |
| **Respostas rápidas** | Textos prontos que aparecem digitando `/atalho` — a pessoa envia com 1 toque | ⚡ Semi (você dispara) |
| **Etiquetas** | Marca cada conversa (novo, agendado, emergência…) pra não perder ninguém | 🗂️ Organização |
| **Catálogo** | Lista de serviços dentro do WhatsApp | Opcional |

> Importante: a saudação e a ausência são **as duas que trabalham sozinhas**. As
> respostas rápidas agilizam muito, mas ainda dependem de alguém tocar pra enviar.
> Um robô 100% automático (menu que responde sozinho a qualquer hora) só na Fase 2.

### Textos prontos

Todos os textos pra colar estão em **`mensagens-prontas.md`** (na mesma pasta):
saudação, ausência, 8 respostas rápidas, triagem de emergência e mensagens de retorno.

### Como configurar (passo a passo)

1. **Instalar** o app **WhatsApp Business** (Play Store / App Store) no celular da clínica.
   Se hoje usam o WhatsApp comum nesse número, o próprio app oferece **migrar** o histórico.
2. **Perfil da empresa:** foto = logotipo, nome "Hospital dos Animais", categoria
   "Veterinário", endereço (Rua Barão de Mesquita, 408 — Tijuca), horário e site (quando no ar).
3. **Mensagem de saudação:** Configurações → Ferramentas comerciais → *Mensagem de saudação* →
   colar o texto do arquivo → destinatários "Todos".
4. **Mensagem de ausência:** mesma tela → *Mensagem de ausência* → colar o texto →
   definir o **horário de expediente** (⚠️ confirmar o horário real com a clínica).
5. **Respostas rápidas:** Ferramentas comerciais → *Respostas rápidas* → criar uma pra cada
   atalho do arquivo (`/agendar`, `/horario`, `/endereco`, `/emergencia`, `/vacina`,
   `/valores`, `/exames`, `/retorno`).
6. **Etiquetas:** criar as etiquetas da lista abaixo e ir marcando as conversas.

### Etiquetas sugeridas (organização das conversas)

- 🆕 Novo contato
- 📅 Quer agendar
- ✅ Agendado
- 🚨 Emergência
- 🩺 Em atendimento
- 💊 Retorno / pós-consulta
- 💤 Sem resposta (seguir depois)

### Triagem de emergência (regra de ouro)

Pet em emergência não pode esperar mensagem. A saudação já oferece a opção **"2 — Emergência"**,
e a resposta rápida `/emergencia` manda a pessoa **ligar na hora** para (21) 4106-2887 e se
encaminhar à clínica. Isso protege o pet e a reputação da clínica.

### Integração que já existe

O site (v1 e v2) tem um **formulário de agendamento que já cai no WhatsApp com tudo preenchido**
(tipo de atendimento, espécie, dia, nome, telefone). Ou seja: site → WhatsApp → resposta rápida
`/agendar` fecha o ciclo. As duas entregas conversam.

---

## Fase 2 — Chatbot de verdade (API oficial, quando fizer sentido)

Quando o volume crescer e valer a pena investir, dá pra ter um **menu que responde sozinho 24h**,
confirma agendamento e integra com agenda/planilha. Isso exige:

- **WhatsApp Business Platform (Cloud API)** da Meta — precisa de conta Meta Business verificada.
- Um **provedor/BSP** (ex.: Meta Cloud API direto, 360dialog, Twilio) — tem **custo por conversa**.
- Migração do número para a API (o número deixa de funcionar no app comum).
- Construção do fluxo (menu → agendamento → confirmação) e hospedagem.

**Recomendação:** só migrar pra Fase 2 depois que a Fase 1 estiver rodando e o gargalo
de atendimento justificar o investimento. Começar simples evita custo e complexidade cedo demais.

---

## Como medir se está funcionando

- Tempo médio até a 1ª resposta (deve cair bastante já na Fase 1).
- % de mensagens fora do horário que recebem retorno (a ausência garante 100%).
- Nº de agendamentos que vieram pelo WhatsApp.
- Conversas sem resposta (etiqueta 💤) tendendo a zero.

## Pendências antes de ativar

- [ ] Confirmar o **horário de expediente** real (pra mensagem de ausência).
- [ ] Confirmar se o número (21) 96404-7262 é o que recebe os contatos.
- [ ] Definir quem opera o WhatsApp no dia a dia.
- [ ] (Opcional) Decidir sobre catálogo de serviços.
