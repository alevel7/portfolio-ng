import { Component, inject, input } from '@angular/core';
import { GeneralService } from '../../service/general.service';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {
  readonly role = input<string | undefined>();
  readonly isSection = input(false);
  private readonly service = inject(GeneralService);

  readonly profileData = this.service.profileData;

  splitTags(raw: string | undefined): string[] {
    if (!raw) {
      return [];
    }
    return raw
      .split('|')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
}
