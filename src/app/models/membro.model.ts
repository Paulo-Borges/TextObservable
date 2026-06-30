export type Membro = {
    id: string,
    nome: string,
    email: string
}

export type MembroCadastrar = Omit<Membro, "id">;

