<<<<<<< HEAD
=======

>>>>>>> 9512943437e087233e544770178480df0f8c6177
"use client";

import React, { useState, useEffect, useRef } from "react";
import { GoogleGenAI } from "@google/genai";
<<<<<<< HEAD
import {
  Sparkles,
  Send,
  Loader2,
  Bot,
  User,
  Terminal,
  Wrench,
=======
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Bot, 
  User, 
  Terminal,
  Wrench
>>>>>>> 9512943437e087233e544770178480df0f8c6177
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { toolsDef } from "../../../lib/ai/tools";

<<<<<<< HEAD
// Import Services
=======
// Import Services for Tool Execution
>>>>>>> 9512943437e087233e544770178480df0f8c6177
import { getVehicles, createVehicle } from "../../../lib/services/vehicles";
import { getDrivers } from "../../../lib/services/drivers";
import { getShipments } from "../../../lib/services/shipments";
import { getRemesas } from "../../../lib/services/remesas";
import { getRoutes } from "../../../lib/services/routes";
import { getManifests, createManifest } from "../../../lib/services/manifests";
import { getMaintenanceRecords } from "../../../lib/services/maintenance";
import { getRiskChecks } from "../../../lib/services/compliance";
import { getFuelRecords } from "../../../lib/services/costs";
<<<<<<< HEAD
=======
// Added missing services imports
>>>>>>> 9512943437e087233e544770178480df0f8c6177
import { getInvoices } from "../../../lib/services/invoicing";
import { getWalletOverview } from "../../../lib/services/wallet";
import { getEmployees, getPayrollRecords } from "../../../lib/services/hr";

interface Message {
  id: string;
<<<<<<< HEAD
  role: "user" | "model" | "system";
  text: string;
  content?: any;
=======
  role: 'user' | 'model' | 'system';
  text: string;
>>>>>>> 9512943437e087233e544770178480df0f8c6177
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
<<<<<<< HEAD
    {
      id: "welcome",
      role: "model",
      text: "Hola, soy tu asistente de **Carga360**. Puedo ayudarte a gestionar la flota, consultar guías, crear manifiestos o verificar antecedentes. ¿Qué necesitas hoy?",
    },
=======
      { id: 'welcome', role: 'model', text: 'Hola, soy tu asistente de Carga360. Puedo ayudarte a gestionar la flota, consultar guías, crear manifiestos o verificar antecedentes. ¿Qué necesitas hoy?' }
>>>>>>> 9512943437e087233e544770178480df0f8c6177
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

<<<<<<< HEAD
  /**
   * Renderiza negritas (**) y maneja saltos de línea de forma segura
   */
  const renderMarkdown = (text: string) => {
    if (!text) return null;

    // Dividir por bloques de negrita **texto**
    const parts = text.split(/(\*\*.*?\*\*)/g);

    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong
            key={i}
            className="font-extrabold text-blue-800 dark:text-blue-300"
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  const executeTool = async (name: string, args: any) => {
    setCurrentTool(name);
    try {
      switch (name) {
        case "list_vehicles":
          return await getVehicles();
        case "register_vehicle":
          return await createVehicle(args);
        case "list_drivers":
          return await getDrivers();
        case "list_shipments":
          return await getShipments();
        case "list_rndc_remesas":
          return await getRemesas();
        case "list_routes":
          return await getRoutes();
        case "list_manifests":
          return await getManifests();
        case "create_manifest":
          return await createManifest(args);
        case "list_maintenance":
          return await getMaintenanceRecords();
        case "list_compliance_checks":
          return await getRiskChecks();
        case "list_fuel_records":
          return await getFuelRecords();
        case "list_invoices":
          return await getInvoices();
        case "get_wallet_summary":
          return await getWalletOverview();
        case "list_employees":
          return await getEmployees();
        case "list_payroll":
          return await getPayrollRecords();
        default:
          return { error: "Herramienta no implementada." };
      }
    } catch (error: any) {
      return { error: error.message };
    } finally {
      setCurrentTool(null);
    }
=======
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
<<<<<<< HEAD
    const userMessageObj: Message = {
      id: Date.now().toString(),
      role: "user",
      text: userMsg,
    };
    setMessages((prev) => [...prev, userMessageObj]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({
        apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || "",
      });

      const model = "gemini-2.5-flash";

      // Enviamos el historial completo para mantener el contexto de razonamiento del modelo
      const history = messages.map(
        (m) =>
          m.content || {
            role: m.role === "model" ? "model" : "user",
            parts: [{ text: m.text }],
          },
      );

      const response = await ai.models.generateContent({
        model: model,
        contents: [
          ...history,
          { role: "user", parts: [{ text: userMsg }] },
        ] as any,
        config: {
          tools: [{ functionDeclarations: toolsDef }],
          systemInstruction:
            "Eres el núcleo de inteligencia de Carga360. Tu misión es asistir a despachadores en la gestión de flota. Sé preciso. Siempre usa negritas (**) para destacar placas, nombres, guías o estados. Mantén respuestas cortas y eficientes.",
        },
      });

      // Verificación de seguridad para TypeScript
      const candidates = response.candidates;
      if (!candidates || candidates.length === 0)
        throw new Error("No se recibió respuesta del núcleo de IA.");

      const modelTurn = candidates[0].content;
      const toolCalls = response.functionCalls;

      if (toolCalls && toolCalls.length > 0) {
        const functionResponses = [];

        for (const call of toolCalls) {
          const toolName = call.name || "";
          const result = await executeTool(toolName, call.args);

          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString() + "_sys",
              role: "system",
              text: `Accediendo a base de datos: ${toolName}`,
            },
          ]);

          functionResponses.push({
            role: "function",
            parts: [
              {
                functionResponse: {
                  name: toolName,
                  response: { result: result },
                },
              },
            ],
          });
        }

        // Segunda llamada para integrar los resultados de las funciones
        const finalResponse = await ai.models.generateContent({
          model: model,
          contents: [
            ...history,
            { role: "user", parts: [{ text: userMsg }] },
            modelTurn, // Importante para la "thought signature"
            ...functionResponses,
          ] as any,
        });

        const finalCandidates = finalResponse.candidates;
        if (!finalCandidates || finalCandidates.length === 0)
          throw new Error("Falla en la síntesis de datos.");

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "_resp",
            role: "model",
            text: finalResponse.text || "He procesado los datos correctamente.",
            content: finalCandidates[0].content,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "_resp",
            role: "model",
            text: response.text || "Entendido.",
            content: modelTurn,
          },
        ]);
      }
    } catch (error: any) {
      console.error("AI Error:", error);
      let errorMsg = "Interrupción en el servicio de IA. Intente de nuevo.";
      if (error.message?.includes("thought signature")) {
        errorMsg =
          "Error de sincronización. Por favor, limpie el chat e intente de nuevo.";
      }
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: "system", text: errorMsg },
      ]);
    } finally {
      setIsLoading(false);
=======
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-500">
<<<<<<< HEAD
      <div className="mb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" /> Asistente Carga360
          </h2>
          <p className="text-muted-foreground mt-1">
            IA conectada a la infraestructura logística en tiempo real.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setMessages([
              {
                id: "welcome",
                role: "model",
                text: "Chat reiniciado. ¿En qué puedo ayudarte?",
              },
            ])
          }
        >
          Limpiar Conversación
        </Button>
      </div>

      <div className="flex-1 bg-card rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-muted">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`flex gap-4 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                    msg.role === "user"
                      ? "bg-primary text-white"
                      : msg.role === "system"
                        ? "bg-muted text-muted-foreground border border-border"
                        : "bg-blue-600 text-white"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="h-5 w-5" />
                  ) : msg.role === "system" ? (
                    <Terminal className="h-4 w-4" />
                  ) : (
                    <Bot className="h-5 w-5" />
                  )}
                </div>
                <div
                  className={`p-4 rounded-2xl text-[14px] shadow-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-white rounded-tr-none"
                      : msg.role === "system"
                        ? "bg-muted text-muted-foreground font-mono text-xs border border-border italic"
                        : "bg-muted/30 text-foreground border border-border rounded-tl-none"
                  }`}
                >
                  {msg.role === "system" ? (
                    <div className="flex items-center gap-2">
                      {currentTool && isLoading ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Wrench className="h-3 w-3" />
                      )}
                      {msg.text}
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap">
                      {renderMarkdown(msg.text)}
                    </div>
=======
      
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
                  )}
                </div>
              </div>
            </div>
          ))}
<<<<<<< HEAD
          {isLoading && !currentTool && (
            <div className="flex justify-start w-full">
              <div className="flex gap-4 items-center">
                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Loader2 className="h-5 w-5 text-white animate-spin" />
                </div>
                <span className="text-sm text-muted-foreground animate-pulse font-medium">
                  Pensando...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-6 bg-muted/10 border-t border-border">
          <form
            onSubmit={handleSend}
            className="flex gap-3 items-center max-w-5xl mx-auto"
          >
            <input
              className="flex-1 h-14 rounded-xl border border-input px-6 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 shadow-sm transition-all"
              placeholder="Ej: 'Listar vehículos en mantenimiento' o 'Verificar antecedentes de 70111222'"
=======
          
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
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
<<<<<<< HEAD
              className="h-14 w-14 rounded-xl shadow-lg bg-primary hover:bg-blue-700 shrink-0 transition-transform active:scale-95"
=======
              className="h-14 w-14 rounded-full shadow-md bg-primary hover:bg-orange-600 shrink-0"
>>>>>>> 9512943437e087233e544770178480df0f8c6177
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <Send className="h-6 w-6" />
              )}
            </Button>
          </form>
<<<<<<< HEAD
          <p className="text-center mt-3 text-[9px] text-muted-foreground uppercase tracking-widest font-bold">
            Carga360 IA Chat • v1.7
          </p>
=======
          <div className="text-center mt-2">
              <p className="text-[11px] text-muted-foreground">
                  IA con acceso a datos en tiempo real. Verifique la información crítica.
              </p>
          </div>
>>>>>>> 9512943437e087233e544770178480df0f8c6177
        </div>
      </div>
    </div>
  );
}
