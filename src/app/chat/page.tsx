import ChatBot from "../../components/ChatBot";

export default function ChatPage() {
  return (
    <main className="flex flex-1 justify-center px-4 py-6">
      <div className="h-[calc(100vh-180px)] min-h-120 w-full max-w-3xl">
        <ChatBot />
      </div>
    </main>
  );
}
