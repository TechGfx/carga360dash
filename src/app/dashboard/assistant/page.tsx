
"use client";

import React, { useState, useEffect, useRef } from "react";
import { GoogleGenAI } from "@google/genai";
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Bot, 
  User, 
  Terminal,
  Wrench
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { toolsDef } from "../../../lib/ai/tools";

// Import Services for Tool Execution
import { getVehicles, createVehicle } from "../../../lib/services/vehicles";
import { getDrivers } from "../../../lib/services/drivers";
import { getShipments } from "../../../lib/services/shipments";
import { getRemesas } from "../../../lib/services/remesas";
import { getRoutes } from "../../../lib/services/routes";
import { getManifests, createManifest } from "../../../lib/services/manifests";
import { getMaintenanceRecords } from "../../../lib/services/maintenance";
import { getRiskChecks } from "../../../lib/services/compliance";
import { getFuelRecords } from "../../../lib/services/costs";
// Added missing services imports
import { getInvoices } from "../../../lib/services/invoicing";
import { getWalletOverview } from "../../../lib/services/wallet";
import { getEmployees, getPayrollRecords } from "../../../lib/services/hr";

interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
      { id: 'welcome', role: 'model', text: 'Hola, soy tu asistente de Carga360. Puedo ayudarte a gestionar la flota, consultar guías, crear manifiestos o verificar antecedentes. ¿Qué necesitas hoy?' }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentTool, setCurrentTool] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- TOOL EXECUTION LOGIC ---
  const executeTool = async (name: string, args: any) => {
      console.log(`Executing tool: ${name}`, args);
      setCurrentTool(name);
      
      try {
          switch(name) {
              case 'list_vehicles': return await getVehicles();
              case 'register_vehicle': return await createVehicle(args);
              case 'list_drivers': return await getDrivers();
              case 'list_shipments': return await getShipments();
              case 'list_rndc_remesas': return await getRemesas();
              case 'list_routes': return await getRoutes();
              case 'list_manifests': return await getManifests();
              case 'create_manifest': return await createManifest(args);
              case 'list_maintenance': return await getMaintenanceRecords();
              case 'list_compliance_checks': return await getRiskChecks();
              case 'list_fuel_records': return await getFuelRecords();
              
              // Added missing tools cases
              case 'list_invoices': return await getInvoices();
              case 'get_wallet_summary': return await getWalletOverview();
              case 'list_employees': return await getEmployees();
              case 'list_payroll': return await getPayrollRecords();
              
              // Add other tools as needed
              default: return { error: "Tool not implemented yet." };
          }
      } catch (error: any) {
          return { error: error.message };
      } finally {
          setCurrentTool(null);
      }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' }); 
        
        const model = 'gemini-2.5-flash';
        
        const history = messages.map(m => ({
            role: m.role === 'model' ? 'model' : 'user',
            parts: [{ text: m.text }]
        }));

        const response = await ai.models.generateContent({
            model: model,
            contents: [
                ...history,
                { role: 'user', parts: [{ text: userMsg }] }
            ] as any, 
            config: {
                tools: [{ functionDeclarations: toolsDef }]
            }
        });

        const toolCalls = response.functionCalls;
        
        if (toolCalls && toolCalls.length > 0) {
            for (const call of toolCalls) {
                const result = await executeTool(call.name, call.args);
                
                setMessages(prev => [...prev, { 
                    id: Date.now().toString() + '_sys', 
                    role: 'system', 
                    text: `Ejecutado: ${call.name}` 
                }]);

                const finalResponse = await ai.models.generateContent({
                    model: model,
                    contents: [
                        ...history,
                        { role: 'user', parts: [{ text: userMsg }] },
                        { role: 'model', parts: [{ functionCall: call }] }, 
                        { role: 'function', parts: [{ functionResponse: { name: call.name, response: { result: result } } }] }
                    ] as any
                });
                
                setMessages(prev => [...prev, { 
                    id: Date.now().toString() + '_resp', 
                    role: 'model', 
                    text: finalResponse.text || "Operación completada."
                }]);
            }
        } else {
            setMessages(prev => [...prev, { 
                id: Date.now().toString() + '_resp', 
                role: 'model', 
                text: response.text || "No pude procesar eso."
            }]);
        }

    } catch (error) {
        console.error("AI Error:", error);
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'system', text: "Error de conexión con el asistente." }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-500">
      
      <div className="mb-4">
        <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" /> Asistente Inteligente
        </h2>
        <p className="text-muted-foreground mt-1">
            Gestiona operaciones, finanzas y talento humano con IA.
        </p>
      </div>

      <div className="flex-1 bg-card rounded-xl shadow-sm border border-border overflow-hidden flex flex-col relative">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-muted">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex w-full ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === "user"
                      ? "bg-primary text-white"
                      : msg.role === "system" 
                      ? "bg-muted text-muted-foreground"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  {msg.role === "user" ? <User className="h-6 w-6" /> : msg.role === "system" ? <Terminal className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
                </div>

                {/* Bubble */}
                <div
                  className={`p-4 rounded-xl text-base shadow-sm ${
                    msg.role === "user"
                      ? "bg-primary text-white rounded-tr-none"
                      : msg.role === "system"
                      ? "bg-muted text-muted-foreground font-mono text-sm border border-border"
                      : "bg-muted/50 text-foreground border border-border rounded-tl-none"
                  }`}
                >
                  {msg.role === "system" ? (
                      <div className="flex items-center gap-2">
                          {currentTool && isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wrench className="h-4 w-4" />}
                          {msg.text}
                      </div>
                  ) : (
                      <div className="whitespace-pre-wrap leading-relaxed">
                          {msg.text}
                      </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && !currentTool && (
             <div className="flex justify-start w-full">
                 <div className="flex gap-3 max-w-[80%] items-center">
                     <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                         <Loader2 className="h-5 w-5 text-white animate-spin" />
                     </div>
                     <span className="text-sm text-muted-foreground animate-pulse">Pensando...</span>
                 </div>
             </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-muted/10 border-t border-border">
          <form
            onSubmit={handleSend}
            className="flex gap-2 items-center max-w-4xl mx-auto"
          >
            <input
              className="flex-1 h-14 rounded-full border border-input px-6 text-base bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm placeholder:text-muted-foreground"
              placeholder="Escribe tu solicitud (ej: 'Busca la guía GUIA-1001' o 'Verifica antecedentes de Pablo E.')"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="h-14 w-14 rounded-full shadow-md bg-primary hover:bg-orange-600 shrink-0"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <Send className="h-6 w-6" />
              )}
            </Button>
          </form>
          <div className="text-center mt-2">
              <p className="text-[11px] text-muted-foreground">
                  IA con acceso a datos en tiempo real. Verifique la información crítica.
              </p>
          </div>
        </div>
      </div>
    </div>
  );
}
