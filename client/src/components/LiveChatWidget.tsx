import { useState, useEffect, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { X, MessageCircle, Send } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const createConversation = trpc.chat.createConversation.useMutation({
    onSuccess: (data) => {
      setConversationId(data.id);
    },
  });

  const sendMessage = trpc.chat.sendMessage.useMutation({
    onSuccess: () => {
      setMessage("");
    },
  });

  const messages = conversationId 
    ? trpc.chat.getMessages?.useQuery({ conversationId }) 
    : { data: [] };

  useEffect(() => {
    if (isOpen && !conversationId && user) {
      createConversation.mutate({ title: "Live Chat Support" });
    }
  }, [isOpen, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.data]);

  const handleSend = () => {
    if (!message.trim() || !conversationId) return;
    sendMessage.mutate({ conversationId, message });
  };

  if (!user) return null;

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(255, 68, 68, 0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card
          style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            width: "380px",
            height: "500px",
            background: "#1a1a1a",
            border: "1px solid #333",
            borderRadius: "12px",
            zIndex: 1000,
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.6)",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)",
              padding: "1rem",
              borderTopLeftRadius: "12px",
              borderTopRightRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <MessageCircle size={20} />
              <span style={{ fontWeight: 600, fontSize: "1rem" }}>Live Support</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                padding: "0.25rem",
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            {!conversationId && (
              <div style={{ color: "#999", textAlign: "center", padding: "2rem" }}>
                Starting conversation...
              </div>
            )}
            {messages.data?.map((msg: any, idx: number) => (
              <div
                key={idx}
                style={{
                  alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "80%",
                }}
              >
                <div
                  style={{
                    background: msg.role === "user" 
                      ? "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)" 
                      : "#2a2a2a",
                    color: "#fff",
                    padding: "0.75rem 1rem",
                    borderRadius: msg.role === "user" ? "12px 12px 0 12px" : "12px 12px 12px 0",
                    fontSize: "0.875rem",
                    lineHeight: "1.5",
                  }}
                >
                  {msg.content}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#666",
                    marginTop: "0.25rem",
                    textAlign: msg.role === "user" ? "right" : "left",
                  }}
                >
                  {msg.role === "user" ? "You" : "Support"}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              padding: "1rem",
              borderTop: "1px solid #333",
              display: "flex",
              gap: "0.5rem",
            }}
          >
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              disabled={!conversationId || sendMessage.isPending}
              style={{
                flex: 1,
                background: "#0a0a0a",
                border: "1px solid #333",
                color: "#fff",
              }}
            />
            <Button
              onClick={handleSend}
              disabled={!message.trim() || !conversationId || sendMessage.isPending}
              style={{
                background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)",
                color: "#fff",
                padding: "0.5rem 1rem",
              }}
            >
              <Send size={18} />
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}
