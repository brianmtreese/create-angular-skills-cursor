import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HelloWorldComponent } from './hello-world/hello-world.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HelloWorldComponent],
  template: `
    <main class="app">
      <app-hello-world
        [todayDate]="todayDate"
        (updateTime)="onUpdateTime($event)"
      />
      @if (lastUpdated(); as updated) {
        <p class="app__updated">Last updated: {{ updated }}</p>
      }
    </main>
  `,
  styles: `
    .app {
      padding: 1rem;
    }

    .app__updated {
      margin-top: 1rem;
    }
  `,
})
export class AppComponent {
  protected readonly todayDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  protected readonly lastUpdated = signal<string | null>(null);

  protected onUpdateTime(isoTimestamp: string): void {
    this.lastUpdated.set(
      new Date(isoTimestamp).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'medium',
      }),
    );
  }
}
