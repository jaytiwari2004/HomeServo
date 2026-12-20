
"use client";

import { useEffect, useRef, useState } from "react";

import api from "@/services/api";
export default function ChatAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello! Welcome to HomeServo. How can I help you?"
        }
    ]);
    const [loading, setLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user") || "null");

        setIsAuthenticated(Boolean(user?.token));
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    const handleSend = async () => {
        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setMessages((prev) => [
            ...prev,
            { role: "user", content: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await api.post("/chat", {
                message: userMessage
            });
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: response.data.reply }
            ]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: "Sorry, something went wrong. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) {
        return null;
    }

    return (
        <>
            {/* Floating Chat Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 rounded-full bg-blue-600 px-5 py-4 text-white shadow-lg hover:bg-blue-700"
            >
                {isOpen ? "Close Chat" : "💬 AI Assistant"}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 z-50 flex h-[450px] w-[350px] flex-col overflow-hidden rounded-xl border bg-white shadow-2xl">

                    {/* Header */}
                    <div className="bg-blue-600 p-4 text-white">
                        <h2 className="font-semibold">
                            HomeServo AI Assistant
                        </h2>
                        <p className="text-sm">
                            How can I help you today?
                        </p>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4">
                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`mb-2 rounded-lg p-3 text-sm ${
                                    item.role === "user"
                                        ? "ml-auto bg-blue-600 text-white"
                                        : "bg-gray-100 text-gray-800"
                                }`}
                            >
                                {item.content}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Message Input */}
                    <div className="flex gap-2 border-t p-3">
                        <input
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") handleSend();
                            }}
                            type="text"
                            placeholder="Type your message..."
                            className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none"
                        />

                        <button
                            onClick={handleSend}
                            disabled={loading}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                        >
                            {loading ? "Sending..." : "Send"}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
