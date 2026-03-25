import { Injectable } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';

@Injectable()
export class ContactService {
  private readonly leads: Array<CreateLeadDto & { id: string; createdAt: string }> = [];

  createLead(payload: CreateLeadDto) {
    const lead = {
      ...payload,
      id: `lead_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    this.leads.push(lead);

    return {
      ok: true,
      lead,
    };
  }

  listLeads() {
    return this.leads;
  }
}
