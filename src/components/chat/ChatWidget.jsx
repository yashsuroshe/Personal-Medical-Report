import { useState, useRef, useEffect } from 'react'
import { FiMessageCircle, FiX, FiSend, FiCpu, FiUser } from 'react-icons/fi'
import { chatAboutReport } from '../../services/geminiService'
import './ChatWidget.css'

export default function ChatWidget({ report }) {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'ai',
            text: "Hi! I'm MedVault AI. I've analyzed this report. You have a Health Score of " + (report.healthScore || 'N/A') + ". What would you like to know?"
        }
    ])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef(null)

    const toggleChat = () => setIsOpen(prev => !prev)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, isTyping, isOpen])

    const handleSend = async (e) => {
        e.preventDefault()
        if (!input.trim()) return

        const userMsg = { id: Date.now(), sender: 'user', text: input.trim() }
        setMessages(prev => [...prev, userMsg])
        setInput('')
        setIsTyping(true)

        try {
            // Check if user provided Gemini API Key
            if (import.meta.env.VITE_GEMINI_API_KEY) {
                const aiResponseText = await chatAboutReport(report, userMsg.text)
                const aiMsg = { id: Date.now() + 1, sender: 'ai', text: aiResponseText }
                setMessages(prev => [...prev, aiMsg])
            } else {
                // Fallback to offline mock response
                setTimeout(() => {
                    const aiMsg = {
                        id: Date.now() + 1,
                        sender: 'ai',
                        text: generateMockResponse(userMsg.text, report)
                    }
                    setMessages(prev => [...prev, aiMsg])
                }, 1500)
            }
        } catch (error) {
            console.error(error)
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: 'Sorry, I encountered an error connecting to MedVault servers.' }])
        } finally {
            setIsTyping(false)
        }
    }

    const generateMockResponse = (query, reportData) => {
        const q = query.toLowerCase()
        if (q.includes('score')) {
            return `Your health score is calculated based on your vitals. You got ${reportData.healthScore}/100.`
        }
        if (q.includes('blood pressure') || q.includes('bp')) {
            return `Your BP is ${reportData.bpSystolic}/${reportData.bpDiastolic} mmHg. Maintain a low sodium diet to help manage it.`
        }
        if (q.includes('improve') || q.includes('advice')) {
            return "Based on your data, focusing on 7-8 hours of sleep and regular moderate exercise would provide the most immediate benefits."
        }
        return "That's a great question. In Phase 6, I'll be connected to the Gemini AI API with RAG to provide highly personalized, medically-grounded answers!"
    }

    return (
        <>
            {/* Floating Action Button */}
            {!isOpen && (
                <button className="chat-fab animate-fade-in-up" onClick={toggleChat} aria-label="Open AI Chat">
                    <FiMessageCircle size={28} />
                    <span className="chat-fab-badge">1</span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="chat-window animate-fade-in-up">
                    <div className="chat-header">
                        <div className="chat-header-info">
                            <div className="chat-ai-avatar">
                                <FiCpu />
                            </div>
                            <div>
                                <h3 className="chat-title">MedVault AI</h3>
                                <span className="chat-status">Report Assistant</span>
                            </div>
                        </div>
                        <button className="chat-close-btn" onClick={toggleChat}>
                            <FiX size={20} />
                        </button>
                    </div>

                    <div className="chat-messages">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`chat-message-wrapper ${msg.sender === 'user' ? 'user' : 'ai'}`}>
                                {msg.sender === 'ai' && (
                                    <div className="chat-msg-avatar ai">
                                        <FiCpu size={14} />
                                    </div>
                                )}
                                <div className={`chat-message ${msg.sender}`}>
                                    {msg.text}
                                </div>
                                {msg.sender === 'user' && (
                                    <div className="chat-msg-avatar user">
                                        <FiUser size={14} />
                                    </div>
                                )}
                            </div>
                        ))}

                        {isTyping && (
                            <div className="chat-message-wrapper ai">
                                <div className="chat-msg-avatar ai">
                                    <FiCpu size={14} />
                                </div>
                                <div className="chat-message ai typing">
                                    <div className="typing-dot"></div>
                                    <div className="typing-dot"></div>
                                    <div className="typing-dot"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSend} className="chat-input-area">
                        <input
                            type="text"
                            className="chat-input"
                            placeholder="Ask me about this report..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit" className="chat-send-btn" disabled={!input.trim() || isTyping}>
                            <FiSend size={18} />
                        </button>
                    </form>
                </div>
            )}
        </>
    )
}
