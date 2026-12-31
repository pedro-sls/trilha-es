import type { Metadata } from "next";
import { REPOSITORY_URL } from "@/components/site";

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
        <h2>Onde os dados ficam</h2>
        <p>
          O login e o progresso são armazenados no{" "}
          <a href="https://supabase.com/privacy">Supabase</a>, que atua como operador
          dos dados em nosso nome.
        </p>
        <h2>Como apagar</h2>
        <p>
          Entre na sua conta, abra o menu com o seu nome no topo e escolha “Apagar
          conta”. A conta e o progresso ligado a ela são removidos de forma permanente.
        </p>
        <h2>Dúvidas</h2>
        <p>
          Abra um pedido no <a href={`${REPOSITORY_URL}/issues`}>GitHub do projeto</a>.
          Os pedidos são públicos, então não escreva dados pessoais neles.
        </p>
      </div>
    </article>
  );
}
