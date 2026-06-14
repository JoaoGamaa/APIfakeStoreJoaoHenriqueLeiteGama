import { Routes } from '@angular/router';
import { DetalheProduto } from './detalhe-produto/detalhe-produto';
import { DetalheUsuario } from './detalhe-usuario/detalhe-usuario';
import { Home } from './home/home';
import { Login } from './login/login';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'FakeStore Shop',
  },
  {
    path: 'produto/:id',
    component: DetalheProduto,
    title: 'Detalhe do produto',
  },
  {
    path: 'login',
    component: Login,
    title: 'Login',
  },
  {
    path: 'minha-conta',
    component: DetalheUsuario,
    title: 'Minha conta',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
