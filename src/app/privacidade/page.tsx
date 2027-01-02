import type { Metadata } from "next";
import { PRIVACY_CONTACT_URL } from "@/components/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Quais dados o Trilha ES guarda, onde e como apagá-los.",
  alternates: { canonical: "/privacidade/" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1>Privacidade</h1>
      <div className="prose mt-4">
        <p>
          Guardamos o mínimo para o site funcionar. Não há anúncios nem rastreamento.
        </p>
        <h2>Sem conta</h2>
        <p>
          O que você marca como estudado e a escolha de tema ficam somente no seu
          navegador. Para apagar, limpe os dados deste site nas configurações do
          navegador.
        </p>
        <h2>Com conta Google</h2>
        <p>Entrar é opcional. Se você entrar, guardamos:</p>
        <ul>
          <li>o nome, o e-mail e a foto do perfil que o Google envia no login;</li>
          <li>os itens que você concluiu (tópicos e exercícios) e quando.</li>
        </ul>
        <p>
          Usamos esses dados apenas para reconhecer sua conta e mostrar seu progresso em
          outros aparelhos. O código que você escreve nos exercícios não é enviado.
        </p>
        <h2>Por que guardamos</h2>
        <p>
          A conta é opcional e existe só para salvar o seu progresso e mostrá-lo em
          outros aparelhos. Se você não quiser que esses dados sejam tratados, basta não
          entrar: o site inteiro funciona sem conta.
        </p>
        <h2>Formulário de avaliação</h2>
        <p>
          “Avaliar este tópico” abre um formulário do Google. Ele recebe só o que você
          escrever, e quem mantém o projeto lê as respostas. Informar nome ou contato é
          opcional.
        </p>
        <h2>Quem mais trata os dados</h2>
        <ul>
          <li>
            O <a href="https://supabase.com/privacy">Supabase</a> faz o login e armazena
            a conta e o progresso. O serviço de autenticação dele também registra o
            endereço IP e o navegador usados.
          </li>
          <li>
            A <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a> hospeda
            o site e registra o endereço IP e o navegador de quem o acessa.
          </li>
        </ul>
        <p>Essas empresas podem tratar os dados fora do Brasil.</p>
        <h2>Por quanto tempo e como apagar</h2>
        <p>
          A conta e o progresso ficam guardados até você excluí-los. Para isso, entre na
          sua conta, abra o menu com o seu nome no topo e escolha “Apagar conta”. Cópias
          de segurança e registros mantidos pelos provedores podem durar mais algum
          tempo depois disso.
        </p>
        <h2>Menores de 18 anos</h2>
        <p>
          Se você tem menos de 18 anos, crie uma conta apenas com a ciência do seu
          responsável. Para estudar e praticar, não é preciso ter conta.
        </p>
        <h2>Responsável e contato</h2>
        <p>
          O responsável pelos dados é o mantenedor do projeto no GitHub. Entre em
          contato pela <a href={PRIVACY_CONTACT_URL}>página do repositório</a>. As
          issues são públicas: não escreva dados pessoais nelas.
        </p>
      </div>
    </article>
  );
}
