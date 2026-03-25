import { Injectable } from '@nestjs/common';

@Injectable()
export class ServicesService {
  getAll() {
    return [
      {
        id: 'landing',
        title: 'Landing Page Conversion',
        summary: 'หน้าเดียวปิดการขายไว พร้อม A/B ready blocks',
        priceStart: 9900,
      },
      {
        id: 'company',
        title: 'Company Profile Website',
        summary: 'เว็บองค์กรครบหน้า แก้คอนเทนต์ง่าย รองรับ SEO',
        priceStart: 24900,
      },
      {
        id: 'ecommerce',
        title: 'Ecommerce Storefront',
        summary: 'หน้าร้านออนไลน์พร้อมระบบตะกร้าและโปรโมชัน',
        priceStart: 39900,
      },
      {
        id: 'dashboard',
        title: 'Business Dashboard',
        summary: 'ระบบหลังบ้านสรุปยอดขายและสถานะโครงการ',
        priceStart: 49900,
      },
    ];
  }
}
