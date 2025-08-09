import { Component } from '@angular/core';
import { Personagem } from '../personagem/personagem';

@Component({
  selector: 'app-votacao',
  imports: [Personagem],
  templateUrl: './votacao.html',
  styleUrl: './votacao.css'
})
export class Votacao {
  nomePersonagem: string = 'Naruto Uzumaki';
  imagemPersonagem: string = 'https://i.pinimg.com/564x/92/91/1b/92911b35b9f96de445aef0c2d90b2e4e.jpg';
  totalVotos: number = 0;

  // Método para receber o evento do componente filho e incrementar votos
  receberVoto(): void {
    this.totalVotos++;
  }
}
