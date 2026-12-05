import { Component } from '@angular/core';
import { GitRepository } from '../../common/git-repository/git-repository';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [GitRepository, TranslocoPipe],
  selector: 'app-vehicle-detection',
  styleUrl: './vehicle-detection.scss',
  templateUrl: './vehicle-detection.html',
})
export class VehicleDetection {}
