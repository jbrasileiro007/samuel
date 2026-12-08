
import { site } from '../config/site'

export function validate({ nome, assunto, mensagem }) {
  const e = {}

  if (nome.trim().length < 2) e.nome = 'Informe seu nome.'
  if (assunto.trim().length < 3) e.assunto = 'Informe o assunto.'
  if (mensagem.trim().length < 5) e.mensagem = 'Escreva uma mensagem.'

  return e
}

export function buildUrl({ nome, assunto, mensagem }) {
  const text = `Olá, Samuel! Meu nome é ${nome.trim()}.\nAssunto: ${assunto.trim()}\n\n${mensagem.trim()}`

  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}
