import { Routes } from '@angular/router';
import { LegalPageComponent } from './legal-page.component';
import { TikTokAppPageComponent } from './tiktok-app-page.component';

export const routes: Routes = [
  { path: 'tiktok', component: TikTokAppPageComponent },
  { path: 'terms', component: LegalPageComponent, data: { document: 'terms' } },
  { path: 'privacy', component: LegalPageComponent, data: { document: 'privacy' } }
];
