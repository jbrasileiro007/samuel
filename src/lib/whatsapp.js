import { site } from '../config/site'
export function validate({ nome, whatsapp, assunto, mensagem }) {
  const e = {}
  if (nome.trim().length < 2) e.nome = 'Informe seu nome.'
  const d = whatsapp.replace(/\D/g, '')
  if (d.length < 10 || d.length > 13) e.whatsapp = 'Informe DDD e número, com 10 a 11 dígitos.'
  if (assunto.trim().length < 3) e.assunto = 'Informe o assunto.'
  if (mensagem.trim().length < 5) e.mensagem = 'Escreva uma mensagem.'
  return e
}
export function buildUrl({ nome, whatsapp, assunto, mensagem }) {
  const text = `Olá, Samuel! Meu nome é ${nome.trim()}.\nAssunto: ${assunto.trim()}\nMeu WhatsApp: ${whatsapp.trim()}\n\n${mensagem.trim()}`
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}
