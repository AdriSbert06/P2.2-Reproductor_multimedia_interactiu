import { Component } from '@angular/core';
import { VideoControlsComponent } from '../videoControls/videoControls.component';
import { AudioControlsComponent } from '../audioControls/audioControls.component';


@Component({
  imports: [VideoControlsComponent, AudioControlsComponent],
  selector: 'app-reproductorInteractiu',
  //styleUrl: './inici.component.css',
  templateUrl: './reproductorInteractiu.component.html',
})
export class ReproductorInteractiuComponent {}
