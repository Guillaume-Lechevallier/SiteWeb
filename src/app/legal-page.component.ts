import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-legal-page',
  template: `
    <main class="legal-shell">
      <a href="/tiktok">← Retour à l’application</a>
      <article>
        <p class="eyebrow">Lechevallier Guillaume</p>
        <h1>{{ title }}</h1>
        <p class="updated">Dernière mise à jour : 14 décembre 2026</p>
        @if (document === 'terms') {
          <h2>Objet</h2><p>Cette application privée aide son propriétaire à organiser et publier ses propres vidéos sur des plateformes sociales autorisées.</p>
          <h2>Accès et utilisation</h2><p>L’accès est réservé au propriétaire de l’application. Toute utilisation non autorisée, tentative d’accès ou utilisation abusive est interdite.</p>
          <h2>Plateformes tierces</h2><p>Les publications sont soumises aux conditions et règles des plateformes concernées. L’application ne garantit ni la disponibilité ni la visibilité d’une publication.</p>
          <h2>Contact</h2><p>Pour toute question : <a href="mailto:moilechevallier&#64;gmail.com">moilechevallier&#64;gmail.com</a>.</p>
        } @else {
          <h2>Données traitées</h2><p>L’application peut traiter des fichiers vidéo, des titres, des descriptions, des hashtags et les jetons d’autorisation nécessaires aux comptes connectés.</p>
          <h2>Finalité</h2><p>Ces données servent uniquement à préparer, planifier et publier les vidéos demandées par le propriétaire du compte.</p>
          <h2>Conservation et sécurité</h2><p>Les vidéos sont conservées sur le serveur privé du propriétaire selon son organisation de publication. Les jetons et secrets sont stockés séparément et ne sont pas publiés. Aucune donnée n’est vendue ni utilisée à des fins publicitaires.</p>
          <h2>Droits et contact</h2><p>Pour toute demande concernant les données : <a href="mailto:moilechevallier&#64;gmail.com">moilechevallier&#64;gmail.com</a>.</p>
        }
      </article>
    </main>
  `,
  styles: [`
    :host { display:block; min-height:100vh; background:#101318; color:#eef2f4; font-family:Arial, sans-serif; }
    .legal-shell { max-width:820px; margin:auto; padding:48px 24px 80px; } a { color:#63d0b1; }
    .legal-shell > a { display:inline-block; margin-bottom:32px; text-decoration:none; }
    article { padding:clamp(26px,6vw,64px); border:1px solid #303944; border-radius:24px; background:#171b22; }
    .eyebrow { color:#63d0b1; font-weight:700; text-transform:uppercase; letter-spacing:.12em; font-size:.78rem; }
    h1 { font-size:clamp(2rem,5vw,4rem); margin:14px 0 8px; } h2 { margin-top:34px; font-size:1.25rem; }
    p { color:#c2cbd0; font-size:1.05rem; line-height:1.7; } .updated { color:#8f9ba3; font-size:.9rem; }
  `]
})
export class LegalPageComponent implements OnInit {
  document: 'terms' | 'privacy' = 'privacy';
  title = 'Politique de confidentialité';

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    this.document = this.route.snapshot.data['document'] === 'terms' ? 'terms' : 'privacy';
    this.title = this.document === 'terms' ? 'Conditions d’utilisation' : 'Politique de confidentialité';
  }
}
