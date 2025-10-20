import { Component, input } from '@angular/core';

@Component({
  selector: 'lib-primary-button',
  imports: [],
  template: `<button>{{ label() }}</button>`,
  styleUrl: './primary-button.css',
})
export class PrimaryButton {
  label = input('Click me!');
}
