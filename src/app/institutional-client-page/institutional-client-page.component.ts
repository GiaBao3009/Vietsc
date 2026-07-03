import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

interface InstitutionCapability {
  number: string;
  title: string;
  copy: string;
  icon: string;
  tone: 'gold' | 'teal' | 'slate';
}

interface FlowStep {
  label: string;
  value: string;
}

interface NetworkTile {
  icon: string;
  title: string;
  meta: string;
  status: string;
}

@Component({
  selector: 'app-institutional-client-page',
  standalone: true,
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './institutional-client-page.component.html',
  styleUrls: ['./institutional-client-page.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InstitutionalClientPageComponent {
  readonly heroImage = 'https://images.unsplash.com/photo-1642790551116-18e150f248e7?auto=format&fit=crop&w=1800&q=85';

  readonly networkTiles: NetworkTile[] = [
    { icon: 'campaign', title: 'Công bố thông tin', meta: 'IR / lịch cổ đông', status: 'Đang theo dõi' },
    { icon: 'account_tree', title: 'Cấu trúc vốn', meta: 'Phát hành / trái phiếu', status: 'Khung phương án' },
    { icon: 'swap_horiz', title: 'Giao dịch lô lớn', meta: 'Thỏa thuận / thanh khoản', status: 'Bảo mật' },
    { icon: 'query_stats', title: 'Báo cáo riêng', meta: 'Ngành / cổ đông', status: 'Theo yêu cầu' },
  ];

  readonly capabilities: InstitutionCapability[] = [
    {
      number: '01',
      title: 'Tư vấn vốn & IR',
      copy: 'Chuẩn hóa câu chuyện doanh nghiệp, lịch công bố và tài liệu trao đổi với cổ đông, quỹ và đối tác chiến lược.',
      icon: 'hub',
      tone: 'gold',
    },
    {
      number: '02',
      title: 'Cấu trúc vốn',
      copy: 'Đánh giá phương án phát hành, trái phiếu, ESOP và cấu trúc sở hữu theo mục tiêu tăng trưởng dài hạn.',
      icon: 'account_tree',
      tone: 'teal',
    },
    {
      number: '03',
      title: 'M&A và đối tác',
      copy: 'Kết nối nhà đầu tư phù hợp, chuẩn bị hồ sơ giao dịch và hỗ trợ đàm phán các điều khoản trọng yếu.',
      icon: 'handshake',
      tone: 'slate',
    },
    {
      number: '04',
      title: 'Giao dịch lô lớn',
      copy: 'Thực thi lô lớn, giao dịch thỏa thuận và phối hợp thanh khoản với nhịp xử lý rõ ràng, bảo mật.',
      icon: 'candlestick_chart',
      tone: 'teal',
    },
  ];

  readonly flow: FlowStep[] = [
    { label: 'Briefing chiến lược', value: '01' },
    { label: 'Khung phương án', value: '02' },
    { label: 'Thực thi & báo cáo', value: '03' },
  ];
}
