import { Module } from '@nestjs/common';
import { ContactController } from './contact/contact.controller';
import { ContactService } from './contact/contact.service';
import { PortfolioController } from './portfolio/portfolio.controller';
import { PortfolioService } from './portfolio/portfolio.service';
import { ServicesController } from './services/services.controller';
import { ServicesService } from './services/services.service';

@Module({
  imports: [],
  controllers: [ServicesController, PortfolioController, ContactController],
  providers: [ServicesService, PortfolioService, ContactService],
})
export class AppModule {}
