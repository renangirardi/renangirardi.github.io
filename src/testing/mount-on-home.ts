import { Component, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

@Component({ template: '' })
class OtherPage {}

// Opens a section of Home as the page at "/", where the site shows it, so that
// its links resolve as they do there. Every other address opens an empty page.
// `home` is the Home of either language.
export async function mountOnHome(section: Type<unknown>, home = '/') {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: home.slice(1), component: section },
        { path: '**', component: OtherPage },
      ]),
    ],
  });
  const harness = await RouterTestingHarness.create(home);
  const page = harness.routeNativeElement!;

  return {
    async addressAfterClicking(label: string): Promise<string> {
      const button = Array.from(page.querySelectorAll('button')).find(
        (candidate) => candidate.textContent?.trim() === label,
      );
      if (!button) {
        throw new Error(`No button "${label}"`);
      }
      button.click();
      await harness.fixture.whenStable();
      return TestBed.inject(Router).url;
    },
  };
}
