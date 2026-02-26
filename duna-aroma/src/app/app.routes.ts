import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component/inicio.component';
import { LoginComponent } from './Login/login.component/login.component';
import { RegistroComponent } from './Registro/registro.component/registro.component';
export const routes: Routes = [
    
    { path: '', component: InicioComponent },  // Esta es la ruta principal
    { path: 'login', component: LoginComponent },  // Ruta específica para login
    { path: 'registro', component: RegistroComponent}  
    
];
