// Starts the application as `main.ts` does, outside TestBed's providers: only
// `appConfig` decides whether data that arrives later reaches the screen.
import { Location, LocationStrategy } from '@angular/common';
import { MockLocationStrategy, SpyLocation } from '@angular/common/testing';
import { ApplicationRef, mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { appConfig } from './app.config';
import { Experience } from './core/models/experience';
import { ExperienceService } from './core/services/experience.service';
import { deferred } from '../testing/deferred';

const JOB: Experience = {
  icon: 'work',
  job: 'Invented Lighthouse Keeper',
  company: 'Invented Company',
  year: '2001',
  city: 'Invented City',
  description: ['Invented task'],
  skills: [],
  logo: 'fiap.png',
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
    const jobs = deferred<Experience[]>();
    const getJobs = jasmine
      .createSpy('getExperienceItems')
      .and.returnValue(jobs.promise);
    const location = new SpyLocation();
    location.setInitialPath('/resume');

    application = await bootstrapApplication(
      AppComponent,
      mergeApplicationConfig(appConfig, {
        providers: [
          { provide: Location, useValue: location },
          { provide: LocationStrategy, useClass: MockLocationStrategy },
          {
            provide: ExperienceService,
            useValue: { getExperienceItems: getJobs },
          },
        ],
      }),
    );
    await waitFor(() => getJobs.calls.any());
    await application.whenStable();
    expect(host.querySelector('app-cv')).not.toBeNull();
    expect(host.textContent).not.toContain(JOB.job);

    jobs.resolve([JOB]);
    await waitFor(() => !!host.textContent?.includes(JOB.job));

    expect(host.textContent)
      .withContext('a job that arrived after the page had settled')
      .toContain(JOB.job);
  });
});
