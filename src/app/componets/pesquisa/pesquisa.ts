import { Component, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MembroService } from '../../services/membro.service';


@Component({
  selector: 'app-pesquisa',
  imports: [FormsModule],
  templateUrl: './pesquisa.html',
  styleUrl: './pesquisa.css',
})
export class Pesquisa {

  id: string = '';
  nome = '';
  email = '';

  constructor(private membroService: MembroService) {
    // Fica vigiando o serviço. Se a tabela mudar o membro lá, o form atualiza aqui!
    effect(() => {
      const membro = this.membroService.membroSelecionado();
      if (membro) {
        this.id = membro.id;
        this.nome = membro.nome;
        this.email = membro.email;
      }
    });
  }

  buttonClick() {
    if (!this.nome || !this.email) return;

    if (this.id !== '') {
      this.atualizar();
      return;
    }

    this.membroService.cadastrarMembro({ nome: this.nome, email: this.email })
      .subscribe(() => {
        this.limparCampos();
        // Dica: Para a tabela atualizar automaticamente aqui, o ideal seria 
        // recarregar a página ou fazer a tabela compartilhar o mesmo Subject do Service.
        window.location.reload(); // Solução rápida temporária para atualizar a lista da tabela
      });
  }

  atualizar() {
    this.membroService.editarMembro({
      id: this.id,
      nome: this.nome,
      email: this.email
    }).subscribe(() => {
      this.limparCampos();
      window.location.reload(); // Solução rápida temporária para atualizar a lista da tabela
    });
  }

  limparCampos() {
    this.id = '';
    this.nome = '';
    this.email = '';
    this.membroService.membroSelecionado.set(null); // limpa no serviço também
  }

}
