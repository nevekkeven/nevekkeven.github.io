import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { GitRepository } from '../../../../common/git-repository/git-repository';

@Component({
  imports: [TranslocoPipe, GitRepository],
  selector: 'app-vehicle-detection',
  styleUrl: './vehicle-detection.scss',
  templateUrl: './vehicle-detection.html',
})
export class VehicleDetection {}
