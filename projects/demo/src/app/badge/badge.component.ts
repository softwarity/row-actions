import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: `<span class="badge" [attr.data-type]="type()">{{ label() }}</span>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './badge.component.scss'
})
export class BadgeComponent {
  readonly type = input.required<string>();
  readonly label = input.required<string>();
}
