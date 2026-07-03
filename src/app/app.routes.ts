import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { InstitutionalClientPageComponent } from './institutional-client-page/institutional-client-page.component';
import { PrivateClientPageComponent } from './private-client-page/private-client-page.component';

export const appRoutes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'khach-hang-ca-nhan', component: PrivateClientPageComponent },
  { path: 'khach-hang-to-chuc', component: InstitutionalClientPageComponent },
  { path: '**', redirectTo: '' },
];
