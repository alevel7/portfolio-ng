import { Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map, tap } from 'rxjs';
import { GeneralService } from '../../service/general.service';
import { ContactComponent } from '../contact/contact.component';
import { ExperienceComponent } from '../experience/experience.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
import { SkillsComponent } from '../skills/skills.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule, PortfolioComponent, ContactComponent, ExperienceComponent, SkillsComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly service = inject(GeneralService);

  readonly role = toSignal(
    this.activatedRoute.paramMap.pipe(
      map((params) => (params.get('role') === 'frontend' ? 'frontend' : 'fullstack')),
      tap((role) => this.service.setRole(role))
    ),
    { initialValue: 'fullstack' }
  );

  readonly profileData = this.service.profileData;
  readonly socials = computed(() => this.profileData()?.socials);

  constructor() {
    this.activatedRoute.fragment
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((fragment) => {
        if (fragment) {
          this.jumpToSection(fragment);
        }
      });
  }

  jumpToSection(section: string | null): void {
    if (section) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
