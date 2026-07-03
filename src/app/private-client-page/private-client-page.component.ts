import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

interface WealthPillar {
  number: string;
  title: string;
  copy: string;
}

interface ClientService {
  title: string;
  copy: string;
  icon: string;
}

@Component({
  selector: 'app-private-client-page',
  standalone: true,
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './private-client-page.component.html',
  styleUrl: './private-client-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivateClientPageComponent {
  readonly heroImage = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85';

  readonly pillars: WealthPillar[] = [
    {
      number: '01',
      title: 'Tầm nhìn tài sản',
      copy: 'Xác định mục tiêu, khẩu vị rủi ro và khung thời gian đầu tư trước khi chọn sản phẩm.',
    },
    {
      number: '02',
      title: 'Danh mục đầu tư',
      copy: 'Cấu trúc cổ phiếu, trái phiếu và tiền gửi theo nguyên tắc cân bằng giữa tăng trưởng và bảo toàn vốn.',
    },
    {
      number: '03',
      title: 'Đồng hành cố vấn',
      copy: 'Rà soát danh mục định kỳ, cập nhật thị trường và hỗ trợ các quyết định quan trọng.',
    },
  ];

  readonly services: ClientService[] = [
    {
      title: 'Tài khoản & giao dịch',
      copy: 'Mở tài khoản, lưu ký, nộp rút tiền và đặt lệnh với quy trình gọn, rõ, có người phụ trách.',
      icon: 'account_balance_wallet',
    },
    {
      title: 'Khuyến nghị đầu tư',
      copy: 'Bản tin, danh mục theo dõi và tín hiệu thị trường được cá nhân hóa theo mục tiêu.',
      icon: 'monitoring',
    },
    {
      title: 'Quản trị rủi ro',
      copy: 'Cảnh báo biến động, cơ cấu lại tỷ trọng và bảo vệ danh mục trong các giai đoạn nhạy cảm.',
      icon: 'verified_user',
    },
    {
      title: 'Kế hoạch tài sản',
      copy: 'Liên kết nhu cầu đầu tư hiện tại với kế hoạch tích lũy, thanh khoản và chuyển giao dài hạn.',
      icon: 'timeline',
    },
  ];
}
