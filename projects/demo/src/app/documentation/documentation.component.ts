import { CUSTOM_ELEMENTS_SCHEMA, Component, ChangeDetectionStrategy } from '@angular/core';
import '@softwarity/interactive-code';

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './documentation.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './documentation.component.scss'
})
export class DocumentationComponent {}
