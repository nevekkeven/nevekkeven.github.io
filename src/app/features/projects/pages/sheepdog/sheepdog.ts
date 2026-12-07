import { Component } from '@angular/core';
import { GitRepository } from '../../../../common/git-repository/git-repository';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [TranslocoPipe, GitRepository],
  selector: 'app-sheepdog',
  styleUrl: './sheepdog.scss',
  templateUrl: './sheepdog.html',
})
export class Sheepdog {}
