// Vetor de usuários
const usuarios = [
  { id: 1, nome: 'Ana', email: 'ana@email.com', senha: 'senha123', expirado: false },
  { id: 2, nome: 'Bruno', email: 'bruno@email.com', senha: 'abc456', expirado: true },
  { id: 3, nome: 'Carlos', email: 'carlos@email.com', senha: 'qwerty789', expirado: false }
];

// Função de login
export function fazerLogin(email, senha) {
  const usuarioEncontrado = usuarios.find(
    usuario => usuario.email === email
  );

  // Usuário não encontrado
  if (!usuarioEncontrado) {
    throw new Error('Credenciais incorretas');
  }

  // Senha incorreta
  if (usuarioEncontrado.senha !== senha) {
    throw new Error('Credenciais incorretas');
  }

  // Credencial expirada
  if (usuarioEncontrado.expirado === true) {
    throw new Error('Renove suas credenciais');
  }

  return 'Login realizado com sucesso'; 
   }