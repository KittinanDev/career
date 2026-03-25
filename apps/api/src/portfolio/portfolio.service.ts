import { Injectable } from '@nestjs/common';

@Injectable()
export class PortfolioService {
  getFeatured() {
    return [
      {
        id: 'beauty-clinic',
        category: 'Service',
        title: 'Beauty Clinic Rebrand',
        impact: '+58% online booking in 6 weeks',
      },
      {
        id: 'coffee-chain',
        category: 'Ecommerce',
        title: 'Coffee Chain Subscription',
        impact: '+31% repeat purchase rate',
      },
      {
        id: 'real-estate',
        category: 'Corporate',
        title: 'Real Estate Sales Platform',
        impact: '-42% manual admin workload',
      },
    ];
  }
}
