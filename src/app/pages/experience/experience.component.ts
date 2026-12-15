import { Component, computed, inject, input } from '@angular/core';
import { GeneralService } from '../../service/general.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  readonly role = input<string | undefined>();
  readonly isSection = input(false);
  private readonly service = inject(GeneralService);

  readonly profileData = this.service.profileData;
  readonly experiences = computed(() => this.profileData()?.experience ?? []);

  splitSkills(raw: string | undefined): string[] {
    if (!raw) {
      return [];
    }
    return raw
      .split('|')
      .map((skill) => skill.trim())
      .filter(Boolean);
  }
}
