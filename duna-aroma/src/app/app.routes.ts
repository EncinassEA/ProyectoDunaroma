import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component/inicio.component';
import { LoginComponent } from './Login/login.component/login.component';
import { RegistroComponent } from './Registro/registro.component/registro.component';
import { NovedadesComponent } from './novedades.component/novedades.component';
import { OfertasComponent } from './ofertas.component/ofertas.component';
import { FofativasComponent } from './fofativas.component/fofativas.component';
import { AdministradorComponent } from './administrador.component/administrador.component';

export const routes: Routes = [
    
    { path: '', component: InicioComponent },  // Esta es la ruta principal
    { path: 'login', component: LoginComponent },  // Ruta específica para login
    { path: 'registro', component: RegistroComponent}  ,
    {path: 'novedades', component: NovedadesComponent},
    {path: 'ofertas', component: OfertasComponent},
    {path: 'fofativas', component: FofativasComponent},
    {path: 'administrador',component: AdministradorComponent}
   

    
];
