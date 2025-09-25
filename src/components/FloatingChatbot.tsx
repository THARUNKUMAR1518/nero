import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your water quality assistant. Ask me anything about water analysis, treatment methods, or water quality parameters!",
      isBot: true,
    },
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = { id: Date.now(), text: message, isBot: false };
    setMessages((prev) => [...prev, newMessage]);
    setMessage("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(message),
        isBot: true,
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage: string) => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes("ph") || msg.includes("acid")) {
      return "pH measures water acidity/alkalinity. Optimal drinking water pH is 6.5-8.5. Low pH can corrode pipes, high pH tastes bitter and can cause scaling.";
    } else if (msg.includes("tds") || msg.includes("dissolve")) {
      return "TDS (Total Dissolved Solids) measures dissolved minerals in water. WHO recommends <500 mg/L for drinking water. High TDS affects taste; very low TDS lacks essential minerals.";
    } else if (msg.includes("turbidity") || msg.includes("cloudy")) {
      return "Turbidity measures water cloudiness. Should be <1 NTU for drinking water. High turbidity can harbor bacteria and reduce disinfection effectiveness.";
    } else if (msg.includes("treatment") || msg.includes("filter")) {
      return "Common water treatment methods: Filtration (removes particles), UV treatment (kills pathogens), RO (removes dissolved solids), and chlorination (disinfection).";
    } else {
      return "I can help with water quality parameters like pH, TDS, turbidity, chlorine levels, and treatment methods. What specific aspect interests you?";
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="lg"
          className="w-14 h-14 rounded-full gradient-primary shadow-glow animate-glow float-animation"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[calc(100vw-3rem)] sm:w-96 animate-slide-up">
          <Card className="glass-card shadow-elegant">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="gradient-primary p-1.5 rounded-lg">
                  <MessageCircle className="h-4 w-4 text-primary-foreground" />
                </div>
                Water Quality Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Messages */}
              <div className="h-60 overflow-y-auto space-y-3 pr-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg text-sm ${
                        msg.isBot
                          ? "bg-muted text-muted-foreground"
                          : "gradient-primary text-primary-foreground"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about water quality..."
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="gradient-primary"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default FloatingChatbot;