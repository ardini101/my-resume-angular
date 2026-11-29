import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Hobbies } from './pages/hobbies/hobbies';
import { Contact } from './pages/contact/contact';
import { HobbiesInterests } from './pages/hobbies-interests/hobbies-interests';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'experience', component: Hobbies },
  { path: 'hobbies', component: HobbiesInterests },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' },
];
