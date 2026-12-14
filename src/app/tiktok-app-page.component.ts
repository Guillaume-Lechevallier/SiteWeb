import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-tiktok-page',
  template: `
    <main class="page-shell">
      <a class="back-link" href="/">← Retour au portfolio</a>
      <section class="hero-card">
        <p class="eyebrow">Lechevallier Guillaume · outils créatifs</p>
        <h1>Publication vidéo multiplateforme</h1>
        <p class="lead">Un outil personnel pour préparer et publier des vidéos courtes sur les plateformes auxquelles son propriétaire a donné accès.</p>
        <div class="actions">
          <a class="primary" href="/privacy">Politique de confidentialité</a>
          <a class="secondary" href="/terms">Conditions d’utilisation</a>
        </div>
      </section>
      <section class="info-grid" aria-label="Informations sur l’application">
        <article><h2>À quoi sert l’application ?</h2><p>Elle organise une file de vidéos, conserve les titres et hashtags choisis, puis transmet les publications aux plateformes après autorisation explicite du propriétaire du compte.</p></article>
        <article><h2>Qui peut l’utiliser ?</h2><p>L’application est un outil privé destiné à Guillaume Lechevallier. Elle n’est pas un service ouvert au public et ne vend aucune donnée.</p></article>
        <article><h2>Besoin d’aide ?</h2><p>Pour toute question concernant les données ou l’accès, contactez <a href="mailto:moilechevallier&#64;gmail.com">moilechevallier&#64;gmail.com</a>.</p></article>
      </section>
    </main>
  `,
  styles: [`
    :host { display:block; min-height:100vh; background:#101318; color:#f4f6f8; font-family:Arial, sans-serif; }
    .page-shell { max-width:1080px; margin:auto; padding:48px 24px 80px; }
    .back-link, a { color:#63d0b1; }
    .back-link { display:inline-block; margin-bottom:44px; text-decoration:none; }
    .hero-card { border:1px solid rgba(99,208,177,.35); border-radius:28px; padding:clamp(32px, 7vw, 82px); background:linear-gradient(135deg,#18231f,#171b26 60%,#24151d); }
    .eyebrow { color:#63d0b1; text-transform:uppercase; letter-spacing:.12em; font-size:.78rem; font-weight:700; }
    h1 { max-width:760px; margin:18px 0; font-size:clamp(2.4rem, 7vw, 5.6rem); line-height:.98; }
    .lead { max-width:680px; color:#c7d0d5; font-size:1.2rem; line-height:1.65; }
    .actions { display:flex; flex-wrap:wrap; gap:14px; margin-top:34px; }
    .actions a { padding:14px 18px; border-radius:999px; text-decoration:none; font-weight:700; }
    .primary { color:#101318 !important; background:#63d0b1; }
    .secondary { border:1px solid #53616a; color:#f4f6f8 !important; }
    .info-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-top:18px; }
    article { padding:26px; border:1px solid #303944; border-radius:20px; background:#171b22; }
    h2 { font-size:1.1rem; margin-top:0; } article p { color:#b9c3c9; line-height:1.6; }
    @media (max-width:760px) { .info-grid { grid-template-columns:1fr; } .page-shell { padding-top:28px; } }
  `]
})
export class TikTokAppPageComponent {}
