import { Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { SignUp } from './Components/sign-up/sign-up';
import { Home } from './Components/home/home';
import { Tasks } from './Components/tasks/tasks';
import { Form } from './Components/form/form';
import { authGuard } from './Guards/auth-guard';




export const routes: Routes = [
    {
  path:'home',
  component:Home,
  canActivate:[authGuard]
    },

    {
    path:'tasks',
    component:Tasks,
    canActivate:[authGuard]
    },

    {
    path:'form',
    component:Form,
    canActivate:[authGuard]
    },
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },

    {
        path:'login',
        component:Login
    },

    {
        path:'signup',
        component:SignUp
    },

    {
        path:'home',
        component:Home
    },

    {
        path:'tasks',
        component:Tasks
    },

    {
        path:'form',
        component:Form
    }
];
