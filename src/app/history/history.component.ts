import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneratorService } from '../generator.service';

@Component({
  selector: 'app-history',
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss'
})
export class HistoryComponent {
  constructor(public generator: GeneratorService) {}
}
