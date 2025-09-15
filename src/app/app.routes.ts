import { Routes } from '@angular/router';
   import { Profile } from './profile/profile';

   export const routes: Routes = [
     { path: '', redirectTo: '/profile', pathMatch: 'full' },
     { path: 'profile', component: Profile }
   ];