import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [TranslocoPipe],
  selector: 'app-git-repository',
  styleUrl: './git-repository.scss',
  templateUrl: './git-repository.html',
})
export class GitRepository {
  repo = input('');
}
