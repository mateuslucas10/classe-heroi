class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase(); // Tratamento para facilitar a comparação
    }

    // Método para o herói atacar
    atacar() {
        let ataque = "";

        // Estrutura de decisão para definir a descrição do ataque conforme o tipo
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque básico"; // Caso seja inserido outro tipo
        }

        // Exibindo a mensagem final formatada
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// --- Exemplos de Uso ---

const heroi1 = new Heroi("Gandalf", 150, "mago");
heroi1.atacar(); // Saída: O mago atacou usando magia

const heroi2 = new Heroi("Aragorn", 87, "guerreiro");
heroi2.atacar(); // Saída: O guerreiro atacou usando espada

const heroi3 = new Heroi("Lee", 32, "monge");
heroi3.atacar(); // Saída: O monge atacou usando artes marciais

const heroi4 = new Heroi("Hanzo", 28, "ninja");
heroi4.atacar(); // Saída: O ninja atacou usando shuriken