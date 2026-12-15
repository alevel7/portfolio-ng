import { Component, computed, inject, input, signal } from '@angular/core';
import { GeneralService } from '../../service/general.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly role = input<string | undefined>();
  readonly isSection = input(false);
  private readonly service = inject(GeneralService);

  readonly profileData = this.service.profileData;
  readonly socials = computed(() => this.profileData()?.socials);
  readonly copiedEmail = signal(false);

  async copyEmail(email: string): Promise<void> {
    if (!email || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      this.copiedEmail.set(true);
      setTimeout(() => this.copiedEmail.set(false), 2500);
    } catch {
      this.copiedEmail.set(false);
    }
  }
}
