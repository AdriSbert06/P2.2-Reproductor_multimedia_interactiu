import { Component, computed, signal } from '@angular/core';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-audioControls',
  templateUrl: './audioControls.component.html',
})
export class AudioControlsComponent {
    readonly pistes = [
        '/audio/El-Lema-Del-Team-Rocket-_-Primera-Generación-Castellano_-Cómete-un-Blog.ogg',
        '/audio/Pitbull - Fireball (Lyrics) ft. John Ryan.mp3',
        '/audio/Bruno Mars - Locked Out Of Heaven.mp3'
    ];

    readonly nomsPistes = [
        'El lema del Team Rocket',
        'Pitbull - Fireball',
        'Bruno Mars - Locked Out Of Heaven'
    ];

    indexPista = signal(0);
    pistaActual = computed(() => this.pistes[this.indexPista()]);
    avis = signal('');
    private reproduccioPendent = false;

    seleccionar(reproductor: HTMLAudioElement, index: number) {
        if (index === this.indexPista()) {
            void reproductor.play().catch(() => {
                this.avis.set('Prem Reproduir.');
            });
            return;
        }

        reproductor.pause();
        this.reproduccioPendent = true;
        this.indexPista.set(index);
        this.avis.set(`Pista seleccionada: ${this.nomsPistes[index]}`);
    }

    anterior(reproductor: HTMLAudioElement) {
        const nouIndex = this.indexPista() === 0
            ? this.pistes.length - 1
            : this.indexPista() - 1;
        this.seleccionar(reproductor, nouIndex);
    }

    seguent(reproductor: HTMLAudioElement) {
        const nouIndex = (this.indexPista() + 1) % this.pistes.length;
        this.seleccionar(reproductor, nouIndex);
    }

    reproduirPendent(reproductor: HTMLAudioElement) {
        if (!this.reproduccioPendent) {
            return;
        }

        this.reproduccioPendent = false;
        void reproductor.play().catch(() => {
            this.avis.set('Prem el reproductor per iniciar la pista.');
        });
    }
}
