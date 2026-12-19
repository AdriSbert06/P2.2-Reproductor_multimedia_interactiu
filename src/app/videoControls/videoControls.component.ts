import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-videoControls',
  //styleUrl: './inici.component.css',
  templateUrl: './videoControls.component.html',
})
export class VideoControlsComponent {
    tempsActual = signal(0);
    durada = signal(0);

    // Les metadades ens donen el màxim de la barra.
    carregarDurada(video: HTMLVideoElement) {
        this.durada.set(video.duration);
    }

    actualitzarTemps(video: HTMLVideoElement) {
        this.tempsActual.set(video.currentTime);
    }

    canviarTemps(video: HTMLVideoElement, valor: string) {
        video.currentTime = Number(valor);
    }

    canviarVolum(video: HTMLVideoElement, valor: string) {
        video.volume = Number(valor);
    }
}