const listaDeUsuarios= [
    {
        nome:'Guilherme',
        email:'guilherme@gmail.com'
    },
    {
        nome:'Arthur',
        email:'arthur@gmail.com'
    },
    {
        nome:'Gustavo',
        email:'gustavo@gmail.com'
    }
];

//retornar usuarios
function retornarUsuarios(){
    return listaDeUsuarios;
}


//adicionar os usuarios
function adicionarUsuarios(usuario){
    listaDeUsuarios.push(usuario);

}


module.exports = {
    retornarUsuarios,
    adicionarUsuarios
}


