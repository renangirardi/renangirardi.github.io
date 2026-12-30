// Starts the application as `main.ts` does, outside TestBed's providers: only
// `appConfig` decides whether data that arrives later reaches the screen.
import { Location, LocationStrategy } from '@angular/common';
import { MockLocationStrategy, SpyLocation } from '@angular/common/testing';
import { ApplicationRef, mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { appConfig } from './app.config';
import { Education } from './core/models/education';
import { EducationService } from './core/services/education.service';
import { deferred } from '../testing/deferred';

const DEGREE: Education = {
  icon: 'work',
  course: 'Invented Lighthouse Keeping',
  university: 'Invented University',
  year: '2001',
  description: 'Invented description',
  skills: [],
  logo: 'fiap.png',
  url: 'https://example.com',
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
    const degrees = deferred<Education[]>();
    const getDegrees = jasmine
      .createSpy('getEducationItems')
      .and.returnValue(degrees.promise);
    const location = new SpyLocation();
    location.setInitialPath('/resume');

    application = await bootstrapApplication(
      AppComponent,
      mergeApplicationConfig(appConfig, {
        providers: [
          { provide: Location, useValue: location },
          { provide: LocationStrategy, useClass: MockLocationStrategy },
          {
            provide: EducationService,
            useValue: {
              getEducationItems: getDegrees,
              getCertificates: () => Promise.resolve([]),
            },
          },
        ],
      }),
    );
    await waitFor(() => getDegrees.calls.any());
    await application.whenStable();
    expect(host.querySelector('app-cv')).not.toBeNull();
    expect(host.textContent).not.toContain(DEGREE.course);

    degrees.resolve([DEGREE]);
    await waitFor(() => !!host.textContent?.includes(DEGREE.course));

    expect(host.textContent)
      .withContext('a degree that arrived after the page had settled')
      .toContain(DEGREE.course);
  });
});
