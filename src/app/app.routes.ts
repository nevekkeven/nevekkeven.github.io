import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Sheepdog } from './pages/sheepdog/sheepdog';
import { VehicleDetection } from './pages/vehicle-detection/vehicle-detection';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'vehicle-detection', component: VehicleDetection },
    { path: 'sheepdog', component: Sheepdog },
];
