# Instituto Médico Planalto

Site institucional para clínica médica. Design premium com paleta navy + dourado, totalmente responsivo e pronto para personalizar para qualquer cliente.

---

## Preview

> Abra `index.html` no navegador — não requer servidor.

---

## Seções

| Seção | Descrição |
|---|---|
| Hero | Fullscreen com CTA, badge e cards de estatísticas |
| Trust Bar | Credenciais, convênios e horários |
| Sobre | História, missão, visão e valores |
| Especialidades | 8 cards com ícones e hover |
| Equipe | Cards dos médicos |
| Depoimentos | 3 avaliações de pacientes |
| Agendamento | CTA WhatsApp + telefone |
| Contato | Endereço, telefone, e-mail e mapa |
| Footer | 4 colunas com links |

---

## Tech Stack

- HTML5
- CSS puro (sem frameworks)
- JavaScript vanilla
- Font Awesome 6.5
- Google Fonts (Inter + Playfair Display)

---

## Estrutura

```
├── index.html
├── css/
│   ├── variables.css   # Tokens de design (cores, sombras, fontes)
│   └── style.css       # Todos os estilos
├── js/
│   └── main.js         # Navbar, menu mobile, animações
└── images/             # Adicione as fotos aqui
```

---

## Como personalizar

**1. Trocar nome e dados da clínica:**
Abra `index.html` e edite nome, endereço, telefone e e-mail.

**2. Trocar cores:**
Edite apenas `css/variables.css`:
```css
--navy: #1a2b4a;      /* cor principal */
--gold: #c9a84c;      /* cor de destaque */
```

**3. Adicionar fotos:**
Coloque as imagens na pasta `images/` e referencie no HTML:
```html
<!-- Hero: imagens/hero.jpg -->
<!-- Sobre: images/clinica.jpg -->
<!-- Médicos: images/dr-carlos.jpg -->
```

**4. Link do WhatsApp:**
Troque o número em todos os `href="https://wa.me/55619..."`.

**5. Link do mapa:**
No Google Maps, clique em Compartilhar → Incorporar mapa → copie o `src` do iframe.

---

## Funcionalidades JS

- Navbar transparente → branca ao rolar
- Menu hambúrguer animado para mobile
- Destaque do link ativo na nav conforme seção visível
- Contador animado nos números do hero
- Cards com fade-in ao entrar na tela

---

## Como publicar (GitHub Pages)

```bash
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/seu-usuario/seu-repo.git
git push -u origin main
```

No GitHub: Settings → Pages → Branch: main → Save.

---

## Licença

Livre para uso pessoal e comercial.
