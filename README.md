# 🍅 Pomodoro Timer

Um cronômetro Pomodoro simples, feito com **HTML, CSS e JavaScript puro** (sem frameworks ou bibliotecas), para ajudar a organizar ciclos de foco e pausa usando a técnica Pomodoro.

## ✨ Funcionalidades

- ⏱️ Cronômetro com ciclos de trabalho (padrão: 30 min) e pausa (5 min)
- ▶️ Iniciar / Pausar o cronômetro a qualquer momento
- ⚙️ Personalizar o tempo de foco com um valor customizado
- 🔄 Reset inteligente:
  - **1º clique**: reinicia o ciclo com o valor customizado definido
  - **2º clique**: volta para o tempo padrão (30 min)
- 🎨 Feedback visual por cor de fundo indicando o estado atual (rodando, pausado, pausa)
- ✅ Validação de entrada (não permite valores inválidos ou negativos)

## 🖥️ Como usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/Burritex/pomodoroTimer.git
   ```
2. Abra o arquivo `index.html` no navegador (não precisa de instalação nem servidor).

## 📁 Estrutura do projeto

```
pomodoroTimer/
├── index.html          # Estrutura da página
├── static/
│   ├── script.js        # Lógica do cronômetro
│   └── style.css        # Estilos e temas visuais
├── LICENSE
└── README.md
```

## 🧠 Como funciona o Reset customizado

Ao aplicar um tempo customizado (ex: 45 min), o botão **Reset** passa a ter um comportamento em duas etapas:

1. **Primeiro clique** → o cronômetro reinicia usando o valor customizado (45 min), sem perdê-lo.
2. **Segundo clique** (a qualquer momento depois) → o cronômetro volta ao padrão de 30 min.

Isso evita que o usuário perca o tempo personalizado sem querer ao clicar em Reset durante o próprio ciclo.

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)

## 🚧 Possíveis melhorias futuras

- [ ] Notificação sonora ao fim de cada ciclo
- [ ] Persistência do estado com `localStorage`
- [ ] Contador de pomodoros concluídos no dia
- [ ] Cronômetro baseado em timestamp (evitar drift em sessões longas)

## 📄 Licença

Este projeto está sob a licença descrita no arquivo [LICENSE](./LICENSE).