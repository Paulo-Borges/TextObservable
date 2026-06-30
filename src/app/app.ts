import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pesquisa } from './componets/pesquisa/pesquisa';
import { Table } from './componets/table/table';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Pesquisa, Table],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 

}
