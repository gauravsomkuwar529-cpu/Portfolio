import { Component, signal } from '@angular/core';
import { Education } from './education/education';

@Component({
  selector: 'app-root',
  imports: [Education],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('GauravSomkuwarPortfolio');
  selectedSection = 'home';
}
