import { Pool } from 'pg';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env, exigirJwtSecret } from '../../config/env';
import { dadoInvalido, conflito, naoEncontrado } from '../../lib/httpError';

export class AuthController {
  constructor(private pool: Pool) {}

  async cadastrar(dados: { nome: string; email: string; senha: string }) {
    const { nome, email, senha } = dados;

    exigirJwtSecret();

    const existente = await this.pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email],
    );
    if (existente.rowCount ?? 0 > 0) {
      throw conflito('E-mail já cadastrado');
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const resultado = await this.pool.query(
      `INSERT INTO users (nome, email, senha_hash)
       VALUES ($1, $2, $3)
       RETURNING id, nome, email, criado_em`,
      [nome, email, senhaHash],
    );

    const usuario = resultado.rows[0];

    const signOptions = { expiresIn: env.jwtExpiresIn } as jwt.SignOptions;
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, papel: 'user' },
      env.jwtSecret,
      signOptions,
    );

    return {
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
      token,
    };
  }

  async login(dados: { email: string; senha: string }) {
    const { email, senha } = dados;

    exigirJwtSecret();

    const resultado = await this.pool.query(
      'SELECT id, nome, email, senha_hash, papel FROM users WHERE email = $1',
      [email],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw dadoInvalido('E-mail ou senha inválidos');
    }

    const usuario = resultado.rows[0];

    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaValida) {
      throw dadoInvalido('E-mail ou senha inválidos');
    }

    const signOptions = { expiresIn: env.jwtExpiresIn } as jwt.SignOptions;
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, papel: usuario.papel || 'user' },
      env.jwtSecret,
      signOptions,
    );

    return {
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
      token,
    };
  }

  async recuperarSenha(email: string) {
    const resultado = await this.pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email],
    );

    if (resultado.rowCount ?? 0 === 0) {
      return { mensagem: 'Se o e-mail estiver cadastrado, você receberá instruções de recuperação.' };
    }

    return { mensagem: 'Se o e-mail estiver cadastrado, você receberá instruções de recuperação.' };
  }

  async obterPerfil(usuarioId: string) {
    const resultado = await this.pool.query(
      'SELECT id, nome, email, papel, criado_em, atualizado_em FROM users WHERE id = $1',
      [usuarioId],
    );

    if (resultado.rowCount ?? 0 === 0) {
      throw naoEncontrado('Usuário não encontrado');
    }

    return resultado.rows[0];
  }
}
