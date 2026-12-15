import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Observable, shareReplay, switchMap } from 'rxjs';
import { Profile } from './model';

export type PortfolioRole = 'fullstack' | 'frontend';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {
  private readonly http = inject(HttpClient);
  private readonly cache = new Map<PortfolioRole, Observable<Profile>>();

  readonly currentRole = signal<PortfolioRole>('fullstack');

  readonly profileData = toSignal(
    toObservable(this.currentRole).pipe(
      switchMap((role) => this.getData(role))
    )
  );

  setRole(role: string | null | undefined): void {
    const normalized: PortfolioRole = role === 'frontend' ? 'frontend' : 'fullstack';
    if (this.currentRole() !== normalized) {
      this.currentRole.set(normalized);
    }
  }

  getData(role: string): Observable<Profile> {
    const normalized: PortfolioRole = role === 'frontend' ? 'frontend' : 'fullstack';
    this.setRole(normalized);

    const cached = this.cache.get(normalized);
    if (cached) {
      return cached;
    }

    const request$ = (normalized === 'frontend' ? this.getFrontEnd() : this.getFullStack())
      .pipe(shareReplay(1));
    this.cache.set(normalized, request$);
    return request$;
  }

  getFullStack(): Observable<Profile> {
    return this.http.get<Profile>('/data/fullstack.json');
  }

  getFrontEnd(): Observable<Profile> {
    return this.http.get<Profile>('/data/frontend.json');
  }

  getRole(): PortfolioRole {
    return this.currentRole();
  }
}
