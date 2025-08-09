import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-personagem',
  imports: [],
  templateUrl: './personagem.html',
  styleUrl: './personagem.css'
})
export class Personagem {
  @Input() nome: string = '';
  @Input() imagem: string = '';
  @Input() votos: number = 0;

  @Output() votoEmitido = new EventEmitter<void>();

  // Método para emitir evento quando o botão votar for clicado
  votar(): void {
    this.votoEmitido.emit();
  }
}
