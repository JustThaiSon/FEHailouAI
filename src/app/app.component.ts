
import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { ImageGeneratorComponent } from './image-generator/image-generator.component';
import { VideoGeneratorComponent } from './video-generator/video-generator.component';
import { ResultsComponent } from './results/results.component';
import { HistoryComponent } from './history/history.component';
import { ToastComponent } from './toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    ImageGeneratorComponent,
    VideoGeneratorComponent,
    ResultsComponent,
    HistoryComponent,
    ToastComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'HailouAIApp';
  @ViewChild(ResultsComponent) resultsComponentRef!: ResultsComponent;
}
