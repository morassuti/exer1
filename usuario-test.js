import assert from 'assert';
import { fazerLogin } from '../src/usuarios.js';

describe('Testando Função de Login', function () {

  it('Validar login realizado com sucesso', function () {
    // Arrange
    const email = 'ana@email.com';
    const senha = 'senha123';
    // Act
    const retornoDaFuncao = fazerLogin(email, senha);
    // Assert
    assert.equal(retornoDaFuncao, 'Login realizado com sucesso');
  });

  it('Validar credencial expirada', function () {
    // Arrange
    const email = 'bruno@email.com';
    const senha = 'abc456';
    // Act & Assert
    assert.throws(
      function () { fazerLogin(email, senha); },
      { message: 'Renove suas credenciais' }
    );
  });

  it('Validar usuário não encontrado', function () {
    // Arrange
    const email = 'naoexiste@email.com';
    const senha = 'qualquersenha';
    // Act & Assert
    assert.throws(
      function () { fazerLogin(email, senha); },
      { message: 'Credenciais incorretas' }
    );
  });

  it('Validar senha incorreta para usuário encontrado', function () {
    // Arrange
    const email = 'carlos@email.com';
    const senha = 'senhaErrada';
    // Act & Assert
    assert.throws(
      function () { fazerLogin(email, senha); },
      { message: 'Credenciais incorretas' }
    );
  });

});