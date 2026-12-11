import ChatBot from "@/components/ChatBot";

export default function CeuminhaPage() {
  // `h-app-content` (globals.css) usa dvh e desconta os paddings do AppShell
  // e o dock inferior, para o campo de envio nunca ficar escondido no celular.
  return (
    <div className="h-app-content mx-auto max-w-4xl">
      <ChatBot />
    </div>
  );
}
