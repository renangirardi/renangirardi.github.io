import { inject } from '@angular/core';
import { CanMatchFn, ResolveFn, Route, Router, Routes } from '@angular/router';

import { HomepageComponent } from './features/pages/homepage/homepage.component';
import { AboutMeComponent } from './features/pages/about-me/about-me.component';
import { CvComponent } from './features/pages/cv/cv.component';
import { PortfolioComponent } from './features/pages/portfolio/portfolio.component';
import { PortfolioItemComponent } from './features/pages/portfolio/portfolio-item/portfolio-item.component';
import { NotFoundComponent } from './features/pages/not-found/not-found.component';
import { INTERFACE_TEXTS } from './core/content/interface-texts';
import {
  addressInLanguage,
  languageOfAddress,
} from './core/utils/page-language/page-language';
import { PORTFOLIO } from './core/content/portfolio';
import { textIn } from './core/utils/translated-text/translated-text';

// The text is read on navigation only: the build loads this file with its
// imports empty (scripts/write-page-files.mjs).
function tabTitle(name: keyof typeof INTERFACE_TEXTS): ResolveFn<string> {
  return (_route, state) =>
    textIn(INTERFACE_TEXTS[name], languageOfAddress(state.url));
}

// An unknown project falls through to the not-found page. Like the titles, the
// list is read on navigation only.
const isProject: CanMatchFn = (route, segments) => {
  const name = segments[route.path!.split('/').indexOf(':route')].path;
  return PORTFOLIO.some((project) => project.route === name);
};

// Written once, with English paths. Each page also gets its Portuguese address below.
const PAGES: Routes = [
  {
    path: '',
    component: HomepageComponent,
    title: tabTitle('titleHome'),
  },
  {
    path: 'about',
    component: AboutMeComponent,
    title: tabTitle('titleAbout'),
  },
  {
    path: 'resume',
    component: CvComponent,
    title: tabTitle('titleResume'),
  },
  {
    path: 'projects',
    component: PortfolioComponent,
    title: tabTitle('titleProjects'),
  },
  {
    path: 'projects/:route',
    component: PortfolioItemComponent,
    canMatch: [isProject],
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
  // Contact is the footer of every page, so the old contact page leads to
  // Home's. A function, because a text would lose the query string.
  {
    path: 'contact',
    redirectTo: ({ queryParams }) =>
      inject(Router).createUrlTree(['/'], {
        queryParams,
        fragment: 'contact',
      }),
    pathMatch: 'full',
  },
  // Last, so that it takes only what nothing above does, in both languages.
  {
    path: '**',
    component: NotFoundComponent,
    title: tabTitle('titleNotFound'),
  },
];
