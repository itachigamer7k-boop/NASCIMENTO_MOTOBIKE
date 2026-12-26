css/
│
├── base/
│   ├── reset.css           # Reset do navegador
│   ├── variables.css       # Cores, fontes e variáveis
│   ├── typography.css      # Tipografia
│   └── global.css          # Estilos globais
│
├── layout/
│   ├── header.css          # Cabeçalho
│   ├── sidebar.css         # Menu lateral
│   ├── navbar.css          # Navegação
│   └── footer.css          # Rodapé
│
├── components/
│   ├── buttons.css         # Botões
│   ├── cards.css           # Cards
│   ├── modals.css          # Modais
│   ├── forms.css           # Formulários
│   ├── tables.css          # Tabelas
│   ├── toast.css           # Notificações
│   └── loader.css          # Carregamento
│
├── pages/
│   ├── dashboard.css       # Página dashboard
│   ├── login.css           # Página login
│   ├── register.css        # Página cadastro
│   ├── profile.css         # Página perfil
│   ├── settings.css        # Página configurações
│   └── faq.css             # Página perguntas frequentes
│
├── sections/
│   ├── hero.css            # Seção principal
│   ├── pricing.css         # Planos e preços
│   └── testimonials.css   # Depoimentos
│
├── responsive/
│   ├── mobile.css          # Celulares
│   ├── tablet.css          # Tablets
│   └── desktop.css         # Computadores
│
└── main.css                # Importação dos CSS

Como importar tudo pelo main.css
Você pode usar @import para centralizar os arquivos:

/* BASE */
@import url('./base/reset.css');
@import url('./base/variables.css');
@import url('./base/typography.css');
@import url('./base/global.css');

/* LAYOUT */
@import url('./layout/header.css');
@import url('./layout/sidebar.css');
@import url('./layout/navbar.css');
@import url('./layout/footer.css');

/* COMPONENTS */
@import url('./components/buttons.css');
@import url('./components/cards.css');
@import url('./components/modals.css');
@import url('./components/forms.css');
@import url('./components/tables.css');
@import url('./components/toast.css');

/* PAGES */
@import url('./pages/dashboard.css');
@import url('./pages/login.css');
@import url('./pages/faq.css');

/* SECTIONS */
@import url('./sections/hero.css');
@import url('./sections/pricing.css');

/* RESPONSIVE */
@import url('./responsive/mobile.css');
@import url('./responsive/tablet.css');
@import url('./responsive/desktop.css');

---------------------------------------------
No HTML, basta:

<link rel="stylesheet" href="css/main.css">
