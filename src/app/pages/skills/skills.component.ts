import { Component, computed, inject, input } from '@angular/core';
import { GeneralService } from '../../service/general.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css'],
  standalone: true
})
export class SkillsComponent {
  readonly role = input<string | undefined>();
  private readonly service = inject(GeneralService);

  readonly profileData = this.service.profileData;
  readonly frontendSkills = computed(() => this.profileData()?.skills?.frontend ?? []);
  readonly backendSkills = computed(() => this.profileData()?.skills?.backend ?? []);
}
