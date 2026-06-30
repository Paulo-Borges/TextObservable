import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Membro } from '../../models/membro.model';
import { MembroService } from '../../services/membro.service';

@Component({
  selector: 'app-table',
  imports: [AsyncPipe],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {

  membros$ = new Observable<Membro[]>()  //novo observable, NÃO ESQUECER DE COLOCAR | async NO @for

   constructor(private membroService: MembroService) {    // conecta no SERVICE
    this.obterMembrosCadastrados()

  }

  //  //form
  // id: string = '';
  // nome = '';
  // email = '';

  preencherCampos(membro: Membro) {
    // this.id = membro.id;
    // this.nome = membro.nome;
    // this.email = membro.email;

    this.membroService.membroSelecionado.set(membro)
  }

  remover(id: number  | string) {
    this.membroService.remover(id)
  .subscribe(() => this.obterMembrosCadastrados())
  window.location.reload(); // Solução rápida temporária para atualizar a lista da tabela
}

 obterMembrosCadastrados() {
    this.membros$ = this.membroService.obterMembros();
  }

}
