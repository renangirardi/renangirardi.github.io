import { Injectable } from '@angular/core';

import { PORTFOLIO } from '../content/portfolio';
import { PortfolioItem } from '../models/portfolio-item';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  async getPortfolioItems(): Promise<PortfolioItem[]> {
    return structuredClone(PORTFOLIO);
  }

  async getPortfolioItemByRoute(
    route: string,
  ): Promise<PortfolioItem | undefined> {
    const items = await this.getPortfolioItems();
    return items.find((item) => item.route === route);
  }
}
