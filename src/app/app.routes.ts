import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';

export const routes: Routes = [
    //definimos ruta raiz por defecto en el proyecto
    {path: "",component:Home}, 
    {path:"home", component: Home},
    {path:"about",component: About},
    {path:"contact",component: Contact},
    {path:"products",component:Products}
];
