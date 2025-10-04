import {Component, effect, inject, signal} from '@angular/core';
import { DragonballService } from '../../services/dragonball.service';
import { CharacterAddComponent } from '../../components/dragonball/character-add/character-add.component';
import {CharacterListComponent} from '../../components/dragonball/character-list/character-list.component';


@Component({
  selector: 'app-dragonball-super',
  imports: [
    CharacterListComponent,
    CharacterAddComponent
  ],
  templateUrl: './dragonball-super.component.html'
})
export class DragonballSuperComponent {
  public dragonballService = inject(DragonballService);
}
