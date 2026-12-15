import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { GeneralService, PortfolioRole } from '../../service/general.service';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent {
  private readonly router = inject(Router);
  private readonly gService = inject(GeneralService);

  readonly showMenu = signal(false);
  readonly role = this.gService.currentRole;

  readonly roles: { id: PortfolioRole; label: string }[] = [
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' }
  ];

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.showMenu.update((open) => !open);
  }

  closeMenu(): void {
    this.showMenu.set(false);
  }

  switchRole(nextRole: PortfolioRole): void {
    this.gService.setRole(nextRole);
    this.closeMenu();
    if (this.router.url.startsWith('/about')) {
      this.router.navigate(['/about', nextRole]);
    }
  }
}
