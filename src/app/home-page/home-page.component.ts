import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SiteFooterComponent } from '../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header/site-header.component';

interface StatItem {
  value: string;
  label: string;
}

interface ServiceItem {
  number: string;
  title: string;
  copy: string;
}

interface CareItem {
  icon: string;
  title: string;
  copy: string;
}

interface ScrollTargets {
  hero: number;
  stats: number;
  services: number;
  care: number;
  market: number;
  securities: number;
  analysis: number;
  clients: number;
  footer: number;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements AfterViewInit, OnDestroy {

  @ViewChild('heroSection', { static: true }) private heroSection!: ElementRef<HTMLElement>;
  @ViewChild('statsSection', { static: true }) private statsSection!: ElementRef<HTMLElement>;
  @ViewChild('servicesSection', { static: true }) private servicesSection!: ElementRef<HTMLElement>;
  @ViewChild('careSection', { static: true }) private careSection!: ElementRef<HTMLElement>;
  @ViewChild('marketFlowZone', { static: true }) private marketFlowZone!: ElementRef<HTMLElement>;
  @ViewChild('securitiesSection', { static: true }) private securitiesSection!: ElementRef<HTMLElement>;
  @ViewChild('analysisSection', { static: true }) private analysisSection!: ElementRef<HTMLElement>;
  @ViewChild('clientsSection', { static: true }) private clientsSection!: ElementRef<HTMLElement>;
  @ViewChild('footerSection', { static: true, read: ElementRef }) private footerSection!: ElementRef<HTMLElement>;

  readonly heroImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBf88VjrxWNn9Nc_m9C_p2gfHhUz2VtxkdcQHNr2d1vqxWNHhaf8s4EJNYNi0XadEVKNdCs-muv8w5EnP5GN5Qp2W0ZA-VoxNxz4goqN2Dx58ctbQMoHtau_TWko3o9b2lvcO6ET2P7KgeQxKch1Dx-acFbCfdorb0hwbnsgq1cCcNowFx5ia2HvLr-FCA8wQYrIyMQ1ONDczduOvjHumOXQsn_MZp3_f8hmhMR13dYJHm4mHSCLpAQslSQoneoAO0gzF6guem9WgXK';
  readonly careImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJgDEuWMHL0648AkpCCyybntfL1JYoMjZCUtcXeXjweQ-PftjY3fU8yptaofBDiB72ZfBwAruPMHNfsNmD4ep8zcVgoI77MdlDyLNSUGlnr5VHH0qMKT4hJEZqWqQEwmCklW6a7Tn4XYRlEDkj_VjzCT81CHRo4d7prpnO8YWqNYCcBwcLW3dWlR-J7BoRZndRUD-eSpkJ5m5vW-MHh-qgBrml8geuN6bbQHiNVh0pv7SLwikZZZGKc8HPIDSciESZSxrg6CCf4KyP';

  readonly stats: StatItem[] = [
    { value: '$42B+', label: 'Tài sản quản lý' },
    { value: '12', label: 'Văn phòng toàn cầu' },
    { value: '280', label: 'Chuyên gia tư vấn' },
    { value: 'AAA', label: 'Xếp hạng rủi ro' },
  ];

  readonly services: ServiceItem[] = [
    {
      number: '01',
      title: 'Tài sản tư nhân',
      copy: 'Quản trị danh mục và hoạch định tài sản được cá nhân hóa để gìn giữ thịnh vượng qua nhiều thế hệ.',
    },
    {
      number: '02',
      title: 'Tư vấn chiến lược',
      copy: 'Đồng hành M&A, tối ưu cấu trúc vốn và hỗ trợ doanh nghiệp điều hướng các thị trường phức tạp.',
    },
    {
      number: '03',
      title: 'Cổ phiếu tổ chức',
      copy: 'Năng lực thực thi giao dịch và nghiên cứu độc quyền cho quỹ hưu trí, quỹ đầu tư và định chế toàn cầu.',
    },
  ];

  readonly careItems: CareItem[] = [
    {
      icon: 'verified',
      title: 'Minh bạch tuyệt đối',
      copy: 'Báo cáo theo thời gian thực và kết nối trực tiếp với đội ngũ cố vấn phụ trách.',
    },
    {
      icon: 'security',
      title: 'Kiểm soát rủi ro vững chắc',
      copy: 'Mô hình stress-test độc quyền trên nhiều kịch bản thị trường và địa chính trị.',
    },
  ];

  private animationFrame = 0;
  private target: ScrollTargets = { hero: 0, stats: 0, services: 0, care: 0, market: 0, securities: 0, analysis: 0, clients: 0, footer: 0 };
  private current: ScrollTargets = { hero: 0, stats: 0, services: 0, care: 0, market: 0, securities: 0, analysis: 0, clients: 0, footer: 0 };

  private readonly onScroll = (): void => this.measureScrollTargets();
  private readonly onResize = (): void => this.measureScrollTargets();

  constructor(
    private readonly zone: NgZone,
    private readonly router: Router,
  ) {}

  openPrivateClient(event: MouseEvent): void {
    event.preventDefault();
    this.router.navigateByUrl('/khach-hang-ca-nhan');
  }

  openInstitutionalClient(event: MouseEvent): void {
    event.preventDefault();
    this.router.navigateByUrl('/khach-hang-to-chuc');
  }

  ngAfterViewInit(): void {

    this.zone.runOutsideAngular(() => {
      this.measureScrollTargets();
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onResize, { passive: true });
      this.animationFrame = requestAnimationFrame(() => this.animateScrollScrub());
    });
  }

  ngOnDestroy(): void {

    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    cancelAnimationFrame(this.animationFrame);
  }



  private measureScrollTargets(): void {
    this.target = {
      hero: this.heroProgress(this.heroSection.nativeElement),
      stats: this.elementProgress(this.statsSection.nativeElement, 0.04, 0.44),
      services: this.elementProgress(this.servicesSection.nativeElement, 0.04, 0.42),
      care: this.elementProgress(this.careSection.nativeElement, 0.02, 0.62),
      market: this.elementProgress(this.marketFlowZone.nativeElement, 0.02, 0.58),
      securities: this.elementProgress(this.securitiesSection.nativeElement, 0.02, 0.48),
      analysis: this.elementProgress(this.analysisSection.nativeElement, 0.02, 0.48),
      clients: this.elementProgress(this.clientsSection.nativeElement, 0.02, 0.46),
      footer: this.elementProgress(this.footerSection.nativeElement, 0.02, 0.56),
    };
  }

  private animateScrollScrub(): void {
    const stiffness = 0.18;

    this.current.hero = this.lerpProgress(this.current.hero, this.target.hero, stiffness);
    this.current.stats = this.lerpProgress(this.current.stats, this.target.stats, stiffness);
    this.current.services = this.lerpProgress(this.current.services, this.target.services, stiffness);
    this.current.care = this.lerpProgress(this.current.care, this.target.care, stiffness);
    this.current.market = this.lerpProgress(this.current.market, this.target.market, stiffness);
    this.current.securities = this.lerpProgress(this.current.securities, this.target.securities, stiffness);
    this.current.analysis = this.lerpProgress(this.current.analysis, this.target.analysis, stiffness);
    this.current.clients = this.lerpProgress(this.current.clients, this.target.clients, stiffness);
    this.current.footer = this.lerpProgress(this.current.footer, this.target.footer, stiffness);

    this.renderHero(this.current.hero);
    this.renderStats(this.smoothStep(this.current.stats));
    this.renderServices(this.smoothStep(this.current.services));
    this.renderCare(this.current.care);
    this.renderMarketFlow(this.current.market);
    this.renderSecurities(this.current.securities);
    this.renderAnalysis(this.current.analysis);
    this.renderClients(this.current.clients);
    this.renderFooter(this.current.footer);

    this.animationFrame = requestAnimationFrame(() => this.animateScrollScrub());
  }

  private renderHero(progress: number): void {
    const el = this.heroSection.nativeElement;
    const eased = this.smoothStep(progress);
    const imageScale = 1 + 0.055 * eased;
    const ellipseW = 80 - 7 * eased;
    const ellipseH = 100 - 4 * eased;

    el.style.setProperty('--hero-copy-y', '0px');
    el.style.setProperty('--hero-copy-opacity', '1');
    el.style.setProperty('--hero-image-x', `${28 * eased}px`);
    el.style.setProperty('--hero-image-scale', `${imageScale}`);
    el.style.setProperty('--hero-line-scale', `${this.clamp(eased / 0.76)}`);
    el.style.setProperty('--hero-clip', `ellipse(${ellipseW}% ${ellipseH}% at 90% 50%)`);
  }

  private renderStats(progress: number): void {
    const el = this.statsSection.nativeElement;
    el.style.setProperty('--stats-line-scale', `${progress}`);
    el.style.setProperty('--stats-opacity', `${progress}`);
    el.style.setProperty('--stats-y', `${20 * (1 - progress)}px`);
  }

  private renderServices(progress: number): void {
    const el = this.servicesSection.nativeElement;
    el.style.setProperty('--services-line-scale', `${progress}`);
    el.style.setProperty('--services-heading-y', `${22 * (1 - progress)}px`);

    if (progress > 0.18) {
      el.classList.add('is-visible');
    }
  }

  private renderCare(progress: number): void {
    const el = this.careSection.nativeElement;
    const eased = this.smoothStep(progress);
    el.style.setProperty('--care-progress', `${this.clamp((eased - 0.15) / 0.67)}`);
    el.style.setProperty('--care-image-y', `${-30 + 60 * eased}px`);
    el.style.setProperty('--care-image-scale', `${0.98 + 0.045 * this.clamp((eased - 0.15) / 0.6)}`);
    el.style.setProperty('--care-quote-y', `${24 - 42 * this.clamp((eased - 0.2) / 0.55)}px`);
    el.style.setProperty('--care-content-y', `${22 - 28 * this.clamp((eased - 0.15) / 0.5)}px`);

    if (eased > 0.28) {
      el.classList.add('is-visible');
    }
  }

  private renderMarketFlow(progress: number): void {
    const el = this.marketFlowZone.nativeElement;
    const eased = this.smoothStep(progress);
    const pulse = Math.sin(eased * Math.PI);

    el.style.setProperty('--market-progress', `${eased}`);
    el.style.setProperty('--market-y', `${-46 + 92 * eased}px`);
    el.style.setProperty('--market-rotate', `${-2.6 + 5.2 * eased}deg`);
    el.style.setProperty('--market-opacity', `${0.07 + 0.055 * pulse}`);
    el.style.setProperty('--market-dash', `${920 - 720 * eased}`);
    el.style.setProperty('--market-soft-dash', `${660 - 520 * eased}`);
    el.style.setProperty('--market-thread-dash', `${540 - 390 * eased}`);
  }
  private renderSecurities(progress: number): void {
    const el = this.securitiesSection.nativeElement;
    const eased = this.smoothStep(progress);
    const late = this.clamp((eased - 0.16) / 0.72);

    el.style.setProperty('--securities-progress', `${eased}`);
    el.style.setProperty('--securities-heading-y', `${28 * (1 - eased)}px`);
    el.style.setProperty('--securities-heading-opacity', `${this.clamp(eased * 1.28)}`);
    el.style.setProperty('--securities-panel-x', `${-40 * (1 - eased)}px`);
    el.style.setProperty('--securities-grid-x', `${36 * (1 - eased)}px`);
    el.style.setProperty('--securities-card-y', `${32 * (1 - late)}px`);
    el.style.setProperty('--securities-card-tilt', `${6 * (1 - late)}deg`);
    el.style.setProperty('--securities-signal-scale', `${late}`);

    const chart = this.clamp((eased - 0.08) / 0.7);
    const chartPulse = Math.sin(chart * Math.PI);
    el.style.setProperty('--securities-chart-y', `${30 - 50 * chart}px`);
    el.style.setProperty('--securities-chart-opacity', `${0.1 + 0.18 * chartPulse}`);
    el.style.setProperty('--securities-chart-dash', `${960 - 790 * chart}`);
    el.style.setProperty('--securities-chart-grid', `${0.22 + 0.36 * chart}`);
    el.style.setProperty('--securities-tick-scale', `${chart}`);

    if (eased > 0.2) {
      el.classList.add('is-visible');
    }
  }

  private renderAnalysis(progress: number): void {
    const el = this.analysisSection.nativeElement;
    const eased = this.smoothStep(progress);
    const late = this.clamp((eased - 0.16) / 0.72);

    el.style.setProperty('--analysis-progress', `${eased}`);
    el.style.setProperty('--analysis-heading-y', `${28 * (1 - eased)}px`);
    el.style.setProperty('--analysis-heading-opacity', `${this.clamp(eased * 1.35)}`);
    el.style.setProperty('--analysis-brief-x', `${-42 * (1 - eased)}px`);
    el.style.setProperty('--analysis-tabs-x', `${38 * (1 - eased)}px`);
    el.style.setProperty('--analysis-card-y', `${22 * (1 - late)}px`);
    el.style.setProperty('--analysis-card-tilt', `${5 * (1 - late)}deg`);
    el.style.setProperty('--analysis-ring-scale', `${0.82 + 0.38 * eased}`);
    el.style.setProperty('--analysis-metric-y', `${18 * (1 - late)}px`);
    el.style.setProperty('--analysis-clip', `${14 * (1 - eased)}%`);

    if (eased > 0.2) {
      el.classList.add('is-visible');
    }
  }
  private renderClients(progress: number): void {
    const el = this.clientsSection.nativeElement;
    const eased = this.smoothStep(progress);
    const late = this.clamp((eased - 0.18) / 0.68);

    el.style.setProperty('--clients-progress', `${eased}`);
    el.style.setProperty('--clients-heading-y', `${26 * (1 - eased)}px`);
    el.style.setProperty('--clients-heading-opacity', `${this.clamp(eased * 1.28)}`);
    el.style.setProperty('--clients-logo-y', `${34 * (1 - late)}px`);
    el.style.setProperty('--clients-logo-tilt', `${7 * (1 - late)}deg`);
    el.style.setProperty('--clients-opacity', `${this.clamp(late * 1.18)}`);
    el.style.setProperty('--clients-gap', `${28 - 14 * late}px`);
    el.style.setProperty('--clients-logo-line', `${0.18 + 0.82 * late}`);

    if (eased > 0.22) {
      el.classList.add('is-visible');
    }
  }

  private renderFooter(progress: number): void {
    const el = this.footerSection.nativeElement;
    const eased = this.smoothStep(progress);

    el.style.setProperty('--footer-progress', `${eased}`);
    el.style.setProperty('--footer-y', `${34 * (1 - eased)}px`);
    el.style.setProperty('--footer-opacity', `${this.clamp(eased * 1.2)}`);

    if (eased > 0.18) {
      el.classList.add('is-visible');
    }
  }

  private heroProgress(el: HTMLElement): number {
    const rect = el.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    return this.clamp((viewport * 0.18 - rect.top) / Math.max(1, rect.height * 0.9));
  }

  private elementProgress(el: HTMLElement, start: number, end: number): number {
    const rect = el.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const raw = (viewport - rect.top) / (viewport + rect.height);
    return this.clamp((raw - start) / (end - start));
  }

  private lerpProgress(current: number, target: number, amount: number): number {
    const next = current + (target - current) * amount;
    return Math.abs(next - target) < 0.001 ? target : next;
  }

  private smoothStep(value: number): number {
    const x = this.clamp(value);
    return x * x * (3 - 2 * x);
  }

  private clamp(value: number): number {
    return Math.min(1, Math.max(0, value));
  }
}
