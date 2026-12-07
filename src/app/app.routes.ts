import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { VehicleDetection } from './features/projects/pages/vehicle-detection/vehicle-detection';
import { Sheepdog } from './features/projects/pages/sheepdog/sheepdog';


export const routes: Routes = [
    { path: '', component: Home },
    { path: 'vehicle-detection', component: VehicleDetection },
    { path: 'sheepdog', component: Sheepdog },
];
