import { Route, Routes } from '@angular/router';

import { HomepageComponent } from './features/pages/homepage/homepage.component';
import { AboutMeComponent } from './features/pages/about-me/about-me.component';
import { ContactComponent } from './features/pages/contact/contact.component';
import { CvComponent } from './features/pages/cv/cv.component';
import { PortfolioComponent } from './features/pages/portfolio/portfolio.component';
import { PortfolioItemComponent } from './features/pages/portfolio/portfolio-item/portfolio-item.component';
import { addressInLanguage } from './core/utils/page-language/page-language';

// Written once, in English. Each page also gets its Portuguese address below.
const PAGES: Routes = [
  {
    path: '',
    component: HomepageComponent,
    title: 'Renan Girardi - Homepage',
  },
  {
    path: 'about',
    component: AboutMeComponent,
    title: 'Renan Girardi - About Me',
  },
  {
    path: 'resume',
    component: CvComponent,
    title: 'Renan Girardi - Curriculum vitæ',
  },
  {
    path: 'projects',
    component: PortfolioComponent,
    title: 'Renan Girardi - Portfolio',
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Renan Girardi - Contact',
  },
  {
    path: 'projects/:route',
    component: PortfolioItemComponent,
  },
];

function inPortuguese(page: Route): Route {
  const address = addressInLanguage(`/${page.path}`, 'pt-BR');
  return { ...page, path: address.slice(1) };
}

export const routes: Routes = [
  ...PAGES,
  ...PAGES.map(inPortuguese),
  // Old addresses, kept for links shared elsewhere. The router carries the
  // query string and fragment over to the new one.
  { path: 'about-me', redirectTo: 'about', pathMatch: 'full' },
  { path: 'cv', redirectTo: 'resume', pathMatch: 'full' },
  { path: 'portfolio', redirectTo: 'projects', pathMatch: 'full' },
  {
    path: 'portfolio/portfolio-item/personal-website',
    redirectTo: 'projects/this-site',
    pathMatch: 'full',
  },
  {
    path: 'portfolio/portfolio-item/pantry-planner-mobile',
    redirectTo: 'projects/pantry-planner',
    pathMatch: 'full',
  },
];
