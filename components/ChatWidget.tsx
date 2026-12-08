import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { generateChatResponse } from "../services/geminiService";
import { ChatMessage, SenderType } from "../types";
export const ChatWidget: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [input, setInput] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [messages, setMessages] = useState<ChatMessage[]>([
		{
			sender: SenderType.AI,
			text: "Привет! Я виртуальный ИИ ассистент Феномен. Спросите меня о навыках, опыте или проектах Комила! 🤖",
		},
	]);
	const messagesEndRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, isOpen]);

	const handleSend = async () => {
		if (!input.trim() || isLoading) return;

		const userMessage = input;
		setInput("");
		setMessages((prev) => [
			...prev,
			{ sender: SenderType.USER, text: userMessage },
		]);
		setIsLoading(true);

		const aiResponse = await generateChatResponse(userMessage);

		setMessages((prev) => [
			...prev,
			{ sender: SenderType.AI, text: aiResponse },
		]);
		setIsLoading(false);
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") handleSend();
	};

	return (
		<>
			<AnimatePresence>
				{!isOpen && (
					<motion.button
						initial={{ scale: 0, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0, opacity: 0 }}
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.9 }}
						onClick={() => setIsOpen(true)}
						className=" fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent hover:bg-blue-500 rounded-full shadow-lg shadow-black/40 flex items-center justify-center text-white cursor-pointer hover:shadow-primary/60 transform transition-all duration-150 ease-in-out border border-line backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
						aria-label="Открыть чат с AI ассистентом"
					>
						<MessageSquare size={24} />
					</motion.button>
				)}
			</AnimatePresence>
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, y: 20, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 20, scale: 0.95 }}
						className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-[380px] h-[500px] bg-card border border-line rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans"
					>
						<div className="p-4 bg-card border-b border-line flex items-center justify-between text-fg">
							<div className="flex items-center gap-2">
								<Sparkles size={18} className="text-accent" />
								<span className="font-bold">AI Ассистент</span>
							</div>
							<button
								onClick={() => setIsOpen(false)}
								className="text-muted hover:text-fg transition-colors"
							>
								<X size={20} />
							</button>
						</div>
						<div className="flex-1 overflow-y-auto p-4 space-y-4 bg-card custom-scrollbar">
							{messages.map((msg, idx) => (
								<div
									key={idx}
									className={`flex ${
										msg.sender === SenderType.USER
											? "justify-end"
											: "justify-start"
									}`}
								>
									<div
										className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
											msg.sender === SenderType.USER
												? "bg-primary text-white rounded-br-none"
												: "bg-raised text-body border border-line rounded-bl-none"
										}`}
									>
										{msg.text}
									</div>
								</div>
							))}

							{isLoading && (
								<div className="flex justify-start">
									<div className="bg-raised p-3 rounded-2xl rounded-bl-none border border-line flex items-center gap-2">
										<Loader2 size={16} className="animate-spin text-primary" />
										<span className="text-xs text-muted">Думаю...</span>
									</div>
								</div>
							)}
							<div ref={messagesEndRef} />
						</div>
						<div className="p-4 bg-raised border-t border-line">
							<div className="relative">
								<input
									type="text"
									value={input}
									onChange={(e) => setInput(e.target.value)}
									onKeyDown={handleKeyPress}
									placeholder="Спросите о Комилджоне..."
									className="w-full bg-card text-fg rounded-full pl-4 pr-12 py-3 text-sm border border-line focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-subtle"
								/>
								<button
									onClick={handleSend}
									disabled={!input.trim() || isLoading}
									className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary rounded-full text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
								>
									<Send size={16} />
								</button>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};
