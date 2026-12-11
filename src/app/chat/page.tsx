import ChatBot from "../../components/ChatBot";

export default function ChatPage() {
  // `h-chat-page` (globals.css) usa dvh e desconta o header fixo — com
  // `100vh` o campo de envio ficava atrás da barra de endereço do celular.
  return (
    <main className="flex flex-1 justify-center px-4 py-4 sm:py-6">
      <div className="h-chat-page w-full max-w-3xl">
        <ChatBot />
      </div>
    </main>
  );
}
