const { retornarUsuarios, adicionarUsuarios} = require ('../src/gerenciarUsuarios');
const {expect} = require('chai');


describe('Testar o gerenciar usuário',function(){
    it('teste para verificar se a inserção do usuario está correta',function(){

        //1-Adicionar o usuario
        adicionarUsuarios(
            {
                nome:'Geovana',
                email:'geovana@gmail.com'
            }
        );

        //2-listar o usuario
        const exibirUsuario = retornarUsuarios();

        //3- comparar o usuario
        expect(exibirUsuario.at(-1)).to.eql({
            nome:'Geovana',
            email:'geovana@gmail.com'

        });

    });

});
