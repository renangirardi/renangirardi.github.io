import { TestBed } from '@angular/core/testing';

import { PortfolioService } from './portfolio.service';

describe('PortfolioService', () => {
  let service: PortfolioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('gives the next call unchanged projects after the returned ones are changed', async () => {
    const projects = await service.getPortfolioItems();
    const original = structuredClone(projects);

    projects[0].title = 'Changed';
    projects[0].technologies.push('Changed');
    projects.pop();

    expect(await service.getPortfolioItems()).toEqual(original);
  });

  it('gives the next call an unchanged project by address after the returned one is changed', async () => {
    const [{ route }] = await service.getPortfolioItems();
    const project = (await service.getPortfolioItemByRoute(route))!;
    const original = structuredClone(project);

    project.title = 'Changed';
    project.technologies.push('Changed');

    expect(await service.getPortfolioItemByRoute(route)).toEqual(original);
  });

  it('gives no project for an address that has none', async () => {
    expect(
      await service.getPortfolioItemByRoute('no-such-project'),
    ).toBeUndefined();
  });
});
