const express = require('express')
const app = express()

app.use(express.json())

const alunos = [
    {
        id: 1,
        nome: "Melissa Borba",
        email:"mellb@gmail.com"
    },
    {
        id: 2,
        nome: "João Henrique",
        email:"jhenrique@gmail.com"
    },
    {
        id: 3,
        nome: "Miguel Borba",
        email:"miguell@gmail.com"
    }
]

app.get("/", function(req, res){
    res.send("Hello Word! Você conseguiu!")
})

app.get("/alunos", function(req, res){
    res.json(alunos)
})

app.get("/alunos", function(req, res){
    const nome = req.query.nome
    // Se não passar query param, retorna todos
    // O ponto de exclamação inverte o valor
    // Se o nome não tive valor ele é falso mas por conta do
    // sinal de explamação ele vira verdadeiro e exercuta o que
    // esta no if
    if(!nome){
        return res.json(alunos)
    }

    const alunosFiltrados = alunos.filter(a => a.nome.toLowerCase().includes(nome.toLowerCase())
    )

    res.json(alunosfiltrados)
})

app.post("/alunos", function(req, res){
    const nomeQueVeioDoCliente = req.body.nome
    const emailQueVeioDoCliente = req.body.email 

    if(!nomeQueVeioDoCliente || !emailQueVeioDoCliente){
        return res.status(400).json({erro: "Nome e e-mail são obrigatóros!"})
    }

    // Criando um objetivo novo com as informações que veio do cliente
    const novoAluno = {
        id: 4,
        nome: nomeQueVeioDoCliente,
        email: emailQueVeioDoCliente
    }

    // Adiciona o novo aluno no final da lista
    alunos.push(novoAluno)
    res.status(201).send()
})





//Buscar por id
app.get("/alunos/:id", function(req, res){
    const id = parseInt(req.params.id) // O query parameter volta como um texto
    
    const aluno = alunos.find(a => a.id == id)

    // Se a variável for nula, é falso, e se tiver alguma coisa é verdadeira
    if (aluno){
        return res.json(aluno)
    } else {
        res.status(404).json("Aluno não encontrado")
    }
})

app.put("/alunos/:id", function(req, res){
    const id = parseInt(req.params.id)
    // const nome = req.body.nome
    // const email = req.body.email

    // Desestruturação do objeto
    const {nome, email} = req.body

    if(!nome || !email){
        return res.status(400).json("Nome e email são obrigatórios")
    }

    // Precisa descobrir em qual posição do array/lista o aluno está pelo id
    const indexDoAluno = alunos.findIndex(a => a.id == id)

    if(indexDoAluno === -1){
        return res.status(404).json("Aluno não encontrado")
    }

    //Substitui os dados do aluno pelos novos dados da requisição
    alunos[indexDoAluno].email = email
    alunos[indexDoAluno].nome = nome

    return res.json(alunos[indexDoAluno])
})

app.delete("/alunos/:id", function(req, res){
    const id = parseInt(req.params.id)
    const index = alunos.findIndex(a => a.id === id)

    //Remove elementos a partir de um index
    //Nesse caso ele remove um elemento a partir do index que foi informado
    //Exemplo: frutas = ["Maçã", "Banana", "Uva", "Abacaxi" ]
    //frutas.splice(1, 2) essa função vai retornar o que foi removido 
    //No caso Banana e Uva ele removeu 2 elementos depois do index 1
    //E a lista de frutas vai ficar apenas ["Maçã", "Banana"]
    const alunoRemovido = alunos.splice(index, 1)
    return res.status(204).json("Aluno deletado com sucesso!")
})

// CONST PROFESSORES

const professores = [
    {
        id: 1,
        nome: "Adalberto",
        disciplina:"Língua Portuguesa",
        anoContratacao: 2018
    },
    {
        id: 2,
        nome: "Raul",
        disciplina:"Geografia",
        anoContratacao: 2026
    },
    {
        id: 3,
        nome: "Mateus",
        disciplina:"Mobile e Back-End",
        anoContratacao: 2025
    }
]

app.get("/", function(req, res){
    res.send("Hello Word! Você conseguiu!")
})



app.get("/professores", function(req, res){
    const anoContratacao = req.query.anoContratacao

    console.log("aa", anoContratacao)

    if(!anoContratacao){
        return res.json(professores)
    }

    const professoresFiltrados = professores.filter(a =>
        a.anoContratacao == anoContratacao
    )

    res.json(professoresFiltrados)
})

app.post("/professores", function(req, res){
    const nomeQueVeioDoCliente = req.body.nome
    const disciplinaDoCliente = req.body.disciplina
    const anoContratacaoDoCliente = req.body.anoContratacao

    if(!nomeQueVeioDoCliente || !anoContratacaoDoCliente || !disciplinaDoCliente){
        return res.status(400).json({erro: "Nome, disciplina e ano de contratação são obrigatórios!"})
    }

    // Criando um objetivo novo com as informações que veio do cliente
    const novoProfessor = {
        id: 4,
        nome: nomeQueVeioDoCliente,
        disciplina: disciplinaDoCliente,
        anoContratacao: anoContratacaoDoCliente
    }

    // Adiciona o novo aluno no final da lista
    professores.push(novoProfessor)
    res.status(201).send()
})

//Buscar por ano de contratação
app.get("/professores/:anoContratacao", function(req, res){
    const anoContratacao = parseInt(req.params.id)
    
    const professores = professores.find(a => a.professores == professores)

    // Se a variável for nula, é falso, e se tiver alguma coisa é verdadeira
    if (professores){
        return res.json(professores)
    } else {
        res.status(404).json("professores não encontrado")
    }
})

app.put("/professores/:id", function(req, res){
    const id = parseInt(req.params.id)
    // const nome = req.body.nome
    // const email = req.body.email

    // Desestruturação do objeto
    const {nome, disciplina, anoContratacao} = req.body

    if(!nome || !disciplina || !anoContratacao){
        return res.status(400).json("Nome, disciplina e ano contração são obrigatórios")
    }

    // Precisa descobrir em qual posição do array/lista o aluno está pelo id
    const indexDoProfessor = professores.findIndex(a => a.id == id)

    if(indexDoProfessor === -1){
        return res.status(404).json("Professor não encontrado")
    }

    //Substitui os dados do aluno pelos novos dados da requisição
    professores[indexDoProfessor].anoContratacao = anoContratacao
    professores[indexDoProfessor].disciplina = disciplina
    professores[indexDoProfessor].nome = nome

    return res.json(professores[indexDoProfessor])
})

app.delete("/professores/:id", function(req, res){
    const id = parseInt(req.params.id)
    const index = professores.findIndex(a => a.id === id)

    const professorRemovido = professores.splice(index, 1)
    return res.status(204).json("Professor deletado com sucesso!")
})


//Monitora/ Escuta a porta 3000
app.listen(3000, function(){
    console.log("Servidor rodando na porta 3000!")
})

