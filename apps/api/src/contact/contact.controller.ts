import { Body, Controller, Get, Post } from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateLeadDto } from './dto/create-lead.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post('lead')
  submitLead(@Body() payload: CreateLeadDto) {
    return this.contactService.createLead(payload);
  }

  @Get('lead')
  getLeads() {
    return this.contactService.listLeads();
  }
}
