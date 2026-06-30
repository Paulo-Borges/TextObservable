import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { environment } from "../../environments/environment";
import { Membro, MembroCadastrar } from "../models/membro.model";

@Injectable({
    providedIn: 'root'
})

export class MembroService {

    private url = `${environment.api}/membro`;  //conexão com Back End( FAKE )

    private http = inject(HttpClient)      // Injetar a conexão
    // não esquecer o provideHttpClient()

    membroSelecionado = signal<Membro | null>(null)      // Sinal que guardará o membro selecionado para edição

    

    obterMembros() {
        return this.http.get<Membro[]>(this.url)   //conectando o http pra pegar o url (banco de dados)
    }

    cadastrarMembro(membro: MembroCadastrar) {
        return this.http.post<Membro>(this.url, membro)
    }

    editarMembro(membro: Membro) {
        return this.http.put<Membro>(`${this.url}/${membro.id}`, membro)

    }
    
    remover(id: number | string) {
        return this.http.delete<Membro>(`${this.url}/${id}`)
    }

}