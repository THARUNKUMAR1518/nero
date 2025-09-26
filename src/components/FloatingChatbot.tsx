import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Maximize2, Droplets, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI("AIzaSyCK82_igjWPxn1Du6avJMRS-JxVj-8P21M");

const FloatingChatbot = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isFullPage, setIsFullPage] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: t('chatbot.welcome'),
      isBot: true,
    },
  ]);

  // Update welcome message when language changes
  useEffect(() => {
    setMessages([
      {
        id: 1,
        text: t('chatbot.welcome'),
        isBot: true,
      },
    ]);
  }, [i18n.language, t]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    const newMessage = { id: Date.now(), text: userMessage, isBot: false };
    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    setIsLoading(true);

    try {
      // Get AI response using Gemini
      const botResponse = await getGeminiResponse(userMessage);
      const response = {
        id: Date.now() + 1,
        text: botResponse,
        isBot: true,
      };
      setMessages((prev) => [...prev, response]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorResponse = {
        id: Date.now() + 1,
        text: t('chatbot.responses.error') || "I'm sorry, I encountered an error. Please try again.",
        isBot: true,
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const getGeminiResponse = async (userMessage: string) => {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      // Create a detailed prompt for water quality and health expertise
      const prompt = `You are a water quality and health expert assistant for a water monitoring system. 
      Please answer the following question with accurate, helpful information about water quality, health impacts, 
      treatment methods, or testing procedures. Focus on topics like:
      - Water quality parameters (pH, TDS, turbidity, chlorine, bacteria, etc.)
      - Health effects of water contaminants
      - Water treatment and purification methods
      - Testing and analysis procedures
      - Safe drinking water standards
      
      User question: ${userMessage}
      
      Please provide a concise, informative response (2-3 sentences maximum) suitable for a general audience.`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API error:', error);
      // Fallback to basic responses if API fails
      return getBasicResponse(userMessage);
    }
  };

  const getBasicResponse = (userMessage: string) => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes("chlorine")) {
      return "Chlorine levels should be between 0.2-1.0 mg/L for safe drinking water. Higher levels can cause taste/odor issues, while lower levels may not provide adequate disinfection.";
    } else if (msg.includes("bacteria") || msg.includes("bacterial")) {
      return "Bacterial contamination can cause serious health issues. Common indicators include E. coli and coliform bacteria. Regular testing and proper disinfection are essential.";
    } else if (msg.includes("ph") || msg.includes("acid")) {
      return t('chatbot.responses.ph');
    } else if (msg.includes("tds") || msg.includes("dissolve")) {
      return t('chatbot.responses.tds');
    } else if (msg.includes("turbidity") || msg.includes("cloudy")) {
      return t('chatbot.responses.turbidity');
    } else if (msg.includes("treatment") || msg.includes("filter")) {
      return t('chatbot.responses.treatment');
    } else {
      return t('chatbot.responses.default');
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isFullPage && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={() => setIsOpen(!isOpen)}
            size="lg"
            className="w-14 h-14 rounded-full gradient-primary shadow-glow animate-glow float-animation"
          >
            {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </Button>
        </div>
      )}

      {/* Full Page Chat */}
      {isFullPage && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm fullpage-chat">
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="border-b bg-card/50 backdrop-blur-sm">
              <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="gradient-primary p-2 rounded-xl">
                    <Bot className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h1 className="text-xl font-semibold">{t('chatbot.title')}</h1>
                    <p className="text-sm text-muted-foreground">Water Quality & Health Expert</p>
                  </div>
                </div>
                <Button
                  onClick={() => setIsFullPage(false)}
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto px-4 py-6 chat-scroll">
                <div className="container mx-auto max-w-4xl space-y-6">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-3 chat-message ${msg.isBot ? "justify-start" : "justify-end"}`}
                    >
                      {msg.isBot && (
                        <div className="gradient-primary p-2 rounded-lg">
                          <Bot className="h-4 w-4 text-primary-foreground" />
                        </div>
                      )}
                      <div
                        className={`max-w-[70%] p-4 rounded-xl shadow-sm ${
                          msg.isBot
                            ? "bg-card text-foreground border"
                            : "gradient-primary text-primary-foreground"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      </div>
                      {!msg.isBot && (
                        <div className="bg-muted p-2 rounded-lg">
                          <Droplets className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-start gap-3">
                      <div className="gradient-primary p-2 rounded-lg">
                        <Bot className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div className="bg-card border p-4 rounded-xl shadow-sm">
                        <div className="flex items-center gap-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent"></div>
                          <span className="text-sm text-muted-foreground">Analyzing your question...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="border-t bg-card/50 backdrop-blur-sm">
              <div className="container mx-auto px-4 py-4">
                <div className="max-w-4xl mx-auto flex gap-3">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about water quality, health effects, chlorine content, bacteria identification..."
                    onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                    className="flex-1 h-12 text-base"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    size="lg"
                    className="gradient-primary h-12 px-6"
                    disabled={isLoading || !message.trim()}
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Regular Chat Window */}
      {isOpen && !isFullPage && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[calc(100vw-3rem)] sm:w-96 animate-slide-up">
          <Card className="glass-card shadow-elegant">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="gradient-primary p-1.5 rounded-lg">
                    <MessageCircle className="h-4 w-4 text-primary-foreground" />
                  </div>
                  {t('chatbot.title')}
                </CardTitle>
                <Button
                  onClick={() => setIsFullPage(true)}
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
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
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-muted p-3 rounded-lg text-sm text-muted-foreground flex items-center gap-2">
                      <div className="animate-spin rounded-full h-3 w-3 border-2 border-primary border-t-transparent"></div>
                      Thinking...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('chatbot.placeholder')}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="gradient-primary"
                  disabled={isLoading || !message.trim()}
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