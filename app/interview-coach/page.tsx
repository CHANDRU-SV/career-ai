"use client";

import { Loader2, Send, ShieldQuestion, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/auth/auth-provider";
import { supabase } from "@/lib/supabase";
import { sendInterviewMessage } from "@/app/interview-coach/actions";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  message: string;
  created_at: string;
};

const modes = [
  "HR Interview",
  "Technical Interview",
  "Mock Interview",
] as const;

const initialQuestions = [
  "Tell me about yourself in 60 seconds.",
  "Explain a React project you are proud of.",
  "How would you debug a slow web page?",
];

export default function InterviewCoachPage() {
  const { user } = useAuth();
  const [selectedMode, setSelectedMode] = useState<typeof modes[number]>("HR Interview");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const modeDescription = useMemo(() => {
    if (selectedMode === "Technical Interview") {
      return "Get technical interview practice with coding and systems questions.";
    }

    if (selectedMode === "Mock Interview") {
      return "Simulate a complete mock interview with follow-up feedback.";
    }

    return "Practice behavioral and HR interview questions with polished feedback.";
  }, [selectedMode]);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    const userId = user.id;
    let cancelled = false;

    async function loadHistory() {
      const { data, error: fetchError } = await supabase
        .from("chat_history")
        .select("id, role, message, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: true });

      if (cancelled) {
        return;
      }

      if (fetchError) {
        setError(fetchError.message);
        return;
      }

      setMessages(
        (data ?? []).map((item) => ({
          id: item.id,
          role: item.role as "user" | "assistant",
          message: item.message,
          created_at: item.created_at,
        })),
      );
    }

    loadHistory();

    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const buildConversation = (history: ChatMessage[], newMessage: ChatMessage | null) => {
    const lines = [`Interview mode: ${selectedMode}`, "Conversation:"];

    history.forEach((message) => {
      lines.push(`${message.role === "user" ? "User" : "Assistant"}: ${message.message}`);
    });

    if (newMessage) {
      lines.push(`${newMessage.role === "user" ? "User" : "Assistant"}: ${newMessage.message}`);
    }

    return lines.join("\n");
  };

  const handleSend = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!inputValue.trim() || !user?.id) {
      return;
    }

    const userId = user.id;
    const trimmedMessage = inputValue.trim();
    const pendingUserMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      message: trimmedMessage,
      created_at: new Date().toISOString(),
    };

    setMessages((current) => [...current, pendingUserMessage]);
    setInputValue("");
    setLoading(true);

    try {
      const { error: insertError } = await supabase.from("chat_history").insert([
        {
          user_id: userId,
          role: "user",
          message: trimmedMessage,
        },
      ]);

      if (insertError) {
        throw insertError;
      }

      const conversation = buildConversation(messages, pendingUserMessage);
      const { assistantReply } = await sendInterviewMessage(conversation);

      const { error: assistantInsertError } = await supabase.from("chat_history").insert([
        {
          user_id: userId,
          role: "assistant",
          message: assistantReply,
        },
      ]);

      if (assistantInsertError) {
        throw assistantInsertError;
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        message: assistantReply,
        created_at: new Date().toISOString(),
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong while sending your message.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (!user?.id) {
      return;
    }

    const userId = user.id;
    setError(null);
    setLoading(true);

    try {
      const { error: deleteError } = await supabase.from("chat_history").delete().eq("user_id", userId);
      if (deleteError) {
        throw deleteError;
      }

      setMessages([]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not clear chat history.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteShell>
      <ProtectedRoute>
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Interview Coach</p>
            <h1 className="mt-3 text-3xl font-bold text-slate-950">Practice interviews with structure</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Practice interview questions, get Gemini-powered feedback, and keep your conversation history saved.</p>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <Card>
                <h2 className="text-xl font-semibold text-slate-950">Practice modes</h2>
                <p className="mt-3 text-sm text-slate-600">Choose how your interview coach should behave.</p>
                <div className="mt-5 grid gap-3">
                  {modes.map((mode) => {
                    const active = mode === selectedMode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSelectedMode(mode)}
                        className={`rounded-lg border p-4 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${
                          active
                            ? "border-blue-300 bg-blue-50 text-slate-950"
                            : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50"
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </Card>

              <Card>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ShieldQuestion aria-hidden="true" className="text-blue-600" size={24} />
                      <div>
                        <h2 className="text-xl font-semibold text-slate-950">Interview chat</h2>
                        <p className="text-sm text-slate-600">{modeDescription}</p>
                      </div>
                    </div>
                    <Button type="button" variant="outline" size="sm" disabled={loading || messages.length === 0} onClick={handleClearChat}>
                      <Trash2 aria-hidden="true" size={16} />
                      Clear chat
                    </Button>
                  </div>

                  <div className="min-h-[300px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 px-4 py-5">
                    <div className="max-h-[380px] space-y-3 overflow-y-auto pr-2">
                      {messages.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-slate-200 bg-white/80 p-6 text-sm text-slate-500">
                          Start your interview by typing a question or introduction.
                        </div>
                      ) : (
                        messages.map((message) => (
                          <div
                            key={message.id}
                            className={`rounded-3xl p-4 text-sm leading-6 ${
                              message.role === "user"
                                ? "bg-white text-slate-900 border border-slate-200 self-end"
                                : "bg-blue-600 text-white"
                            }`}
                          >
                            <div className="font-semibold uppercase tracking-wide text-xs mb-2">
                              {message.role === "user" ? "You" : "Coach"}
                            </div>
                            <p className="whitespace-pre-wrap">{message.message}</p>
                          </div>
                        ))
                      )}
                      <div ref={bottomRef} />
                    </div>
                  </div>

                  {error ? <p className="text-sm text-red-600">{error}</p> : null}

                  <form onSubmit={handleSend} className="grid gap-4">
                    <Textarea
                      label="Message"
                      value={inputValue}
                      onChange={(event) => setInputValue(event.target.value)}
                      placeholder="Ask the coach a question or start your interview..."
                      disabled={loading}
                    />
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-slate-500">Responses are generated with Gemini and saved to your chat history.</p>
                      <Button type="submit" disabled={loading || !inputValue.trim()}>
                        {loading ? (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 className="animate-spin" size={16} />
                            Sending...
                          </span>
                        ) : (
                          <>
                            <Send aria-hidden="true" size={16} />
                            Send
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </ProtectedRoute>
    </SiteShell>
  );
}

