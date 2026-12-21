import { Component, signal } from '@angular/core';

interface InteractiveMoment {
    id: number;
    time: number;
    chapter: string;
    info: string;
    question: string;
    answers: string[];
    correctAnswer: number;
}

@Component({
  imports: [],
  selector: 'app-videoControls',
  //styleUrl: './inici.component.css',
  templateUrl: './videoControls.component.html',
})
export class VideoControlsComponent {
    tempsActual = signal(0);
    durada = signal(0);
    subtitolsActius = signal(false);
    menuVelocitatObert = signal(false);
    velocitatActual = signal(1);
    infoActual = signal<InteractiveMoment | null>(null);
    preguntaPendent = signal<InteractiveMoment | null>(null);
    respostaSeleccionada = signal<number | null>(null);
    momentsCompletats = signal<number[]>([]);

    readonly moments: InteractiveMoment[] = [
        {
            id: 1,
            time: 42,
            chapter: 'Les vuit medalles',
            info: "Per participar a la Lliga Pokémon, l'entrenador ha aconseguit les vuit medalles de gimnàs.",
            question: 'Quantes medalles de gimnàs ha aconseguit?',
            answers: ['Sis', 'Vuit', 'Deu'],
            correctAnswer: 1,
        },
        {
            id: 2,
            time: 120,
            chapter: "L'Alt Comandament",
            info: "En Bruno es presenta com un dels membres de l'Alt Comandament, els rivals que cal superar a la Lliga.",
            question: "De quin grup forma part en Bruno?",
            answers: ["De l'Alt Comandament", 'Dels líders de gimnàs', 'Dels professors Pokémon'],
            correctAnswer: 0,
        },
        {
            id: 3,
            time: 267,
            chapter: 'El campió de la Lliga',
            info: "Després de superar els seus rivals, l'entrenador celebra que s'ha convertit en campió de la Lliga Pokémon.",
            question: 'Quin títol aconsegueix l’entrenador?',
            answers: ['Campió de la Lliga Pokémon', 'Líder de gimnàs', 'Professor Pokémon'],
            correctAnswer: 0,
        },
    ];

    carregarDurada(video: HTMLVideoElement) {
        this.durada.set(Number.isFinite(video.duration) ? video.duration : 0);
        this.actualitzarTemps(video);

        const subtitols = video.textTracks[0];
        if (subtitols) {
            subtitols.mode = 'showing';
            this.subtitolsActius.set(true);
        }
    }

    actualitzarTemps(video: HTMLVideoElement) {
        this.tempsActual.set(video.currentTime);
        this.comprovarMoments(video);
    }

    canviarTemps(video: HTMLVideoElement, valor: string) {
        video.currentTime = Number(valor);
        this.actualitzarTemps(video);
    }

    anarACapitol(video: HTMLVideoElement, moment: InteractiveMoment) {
        this.infoActual.set(moment);
        video.currentTime = moment.time;
        this.actualitzarTemps(video);
    }

    reproduir(video: HTMLVideoElement) {
        if (!this.preguntaPendent()) {
            video.play();
        }
    }

    controlarReproduccio(video: HTMLVideoElement) {
        if (this.preguntaPendent()) {
            video.pause();
        }
    }

    reiniciar(video: HTMLVideoElement) {
        if (this.preguntaPendent()) {
            return;
        }

        video.currentTime = 0;
        this.momentsCompletats.set([]);
        this.preguntaPendent.set(null);
        this.respostaSeleccionada.set(null);
        this.infoActual.set(null);
        this.actualitzarTemps(video);
    }

    respondre(index: number) {
        if (this.preguntaPendent() && this.respostaSeleccionada() === null) {
            this.respostaSeleccionada.set(index);
        }
    }

    respostaCorrecta(moment: InteractiveMoment): string {
        return moment.answers[moment.correctAnswer];
    }

    continuarDespresDePregunta(video: HTMLVideoElement) {
        const pregunta = this.preguntaPendent();
        if (!pregunta || this.respostaSeleccionada() === null) {
            return;
        }

        this.momentsCompletats.update((completats) =>
            completats.includes(pregunta.id) ? completats : [...completats, pregunta.id],
        );
        this.preguntaPendent.set(null);
        this.respostaSeleccionada.set(null);
        video.play();
    }

    private comprovarMoments(video: HTMLVideoElement) {
        const moment = this.moments.find(
            (candidat) =>
                video.currentTime >= candidat.time &&
                !this.momentsCompletats().includes(candidat.id),
        );

        if (!moment) {
            const info = [...this.moments]
                .reverse()
                .find((candidat) => video.currentTime >= candidat.time);
            this.infoActual.set(info ?? null);
            return;
        }

        this.infoActual.set(moment);
        if (this.preguntaPendent()?.id !== moment.id) {
            this.preguntaPendent.set(moment);
            this.respostaSeleccionada.set(null);
        }

        video.pause();
        if (video.currentTime > moment.time) {
            video.currentTime = moment.time;
        }
    }

    canviarVolum(video: HTMLVideoElement, valor: string) {
        video.volume = Number(valor);
    }

    canviarSubtitols(video: HTMLVideoElement) {
        const subtitols = video.textTracks[0];
        if (!subtitols) {
            return;
        }

        subtitols.mode = subtitols.mode === 'showing' ? 'disabled' : 'showing';
        this.subtitolsActius.set(subtitols.mode === 'showing');
    }

    canviarVelocitat(video: HTMLVideoElement, velocitat: number) {
        video.playbackRate = velocitat;
        this.velocitatActual.set(velocitat);
        this.menuVelocitatObert.set(false);
    }

    formatarVelocitat(velocitat: number): string {
        return String(velocitat).replace('.', ',');
    }

    formatarTemps(temps: number): string {
        if (!Number.isFinite(temps)) {
            return '--:--';
        }

        const segonsTotals = Math.floor(temps);
        const minuts = Math.floor(segonsTotals / 60);
        const segons = String(segonsTotals % 60).padStart(2, '0');
        return `${minuts}:${segons}`;
    }
}