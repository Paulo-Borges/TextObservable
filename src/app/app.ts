import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pesquisa } from './componets/pesquisa/pesquisa';
import { Table } from './componets/table/table';
import { Header } from './componets/header/header';
import { Footer } from './componets/footer/footer';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Pesquisa, Table, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 

}
