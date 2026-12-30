// Starts the application as `main.ts` does, outside TestBed's providers: only
// `appConfig` decides whether data that arrives later reaches the screen.
import { Location, LocationStrategy } from '@angular/common';
import { MockLocationStrategy, SpyLocation } from '@angular/common/testing';
import { ApplicationRef, mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { appConfig } from './app.config';
import { PortfolioItem } from './core/models/portfolio-item';
import { PortfolioService } from './core/services/portfolio.service';
import { deferred } from '../testing/deferred';

// An empty picture, so that no file is asked for.
const IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const PROJECT: PortfolioItem = {
  title: 'Invented Lighthouse',
  year: '2001',
  summary: 'Invented summary',
  technologies: [],
  description: 'Invented description',
  features: [],
  imageUrls: [IMAGE],
  links: [],
  route: 'invented-lighthouse',
};

// Waits for the condition, and gives up so that the assertion can report.
async function waitFor(condition: () => boolean): Promise<void> {
  const end = performance.now() + 1000;
  while (!condition() && performance.now() < end) {
    await new Promise((done) => setTimeout(done, 10));
  }
}

describe('appConfig', () => {
  let application: ApplicationRef | undefined;
  let host: HTMLElement;

  beforeEach(() => {
    host = document.body.appendChild(document.createElement('app-root'));
  });

  afterEach(() => {
    application?.destroy();
    host.remove();
  });

  it('shows data that arrives after the page has settled', async () => {
    const projects = deferred<PortfolioItem[]>();
    const getProjects = jasmine
      .createSpy('getPortfolioItems')
      .and.returnValue(projects.promise);
    const card = () =>
      host.querySelector<HTMLElement>('.portfolio-item__container');
    const location = new SpyLocation();
    location.setInitialPath('/projects');

    application = await bootstrapApplication(
      AppComponent,
      mergeApplicationConfig(appConfig, {
        providers: [
          { provide: Location, useValue: location },
          { provide: LocationStrategy, useClass: MockLocationStrategy },
          {
            provide: PortfolioService,
            useValue: { getPortfolioItems: getProjects },
          },
        ],
      }),
    );
    await waitFor(() => getProjects.calls.any());
    await application.whenStable();
    expect(host.querySelector('app-portfolio')).not.toBeNull();
    expect(card()).toBeNull();

    projects.resolve([PROJECT]);
    await waitFor(() => !!card());

    expect(card()?.style.getPropertyValue('--bg'))
      .withContext('a project that arrived after the page had settled')
      .toContain(IMAGE);
  });
});
