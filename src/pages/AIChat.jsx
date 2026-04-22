import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MdSend, MdMic, MdMicOff, MdVolumeUp, MdVolumeOff } from 'react-icons/md';
import { chatWithAI } from '../utils/ai';
import { storage } from '../utils/storage';
import './AIChat.css';

const suggestions = [
    "Where should I go next?",
    "Best cheap country for 1 month?",
    "Tell me about Bali",
    "Tell me about Tokyo",
    "Compare Chiang Mai vs Lisbon",
    "Famous places in Barcelona",
    "Tips for first-time nomad",
    "Best WiFi cities for remote work"
];

// ── Speech Recognition Setup ────────────────────────────
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function useSpeechRecognition() {
    const [isListening, setIsListening] = useState(false);
    const [supported, setSupported] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if (SpeechRecognition) {
            setSupported(true);
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';
            recognitionRef.current = recognition;
        }
    }, []);

    const startListening = (onResult) => {
        if (!recognitionRef.current) return;
        recognitionRef.current.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
            setIsListening(false);
        };
        recognitionRef.current.onerror = () => setIsListening(false);
        recognitionRef.current.onend = () => setIsListening(false);
        recognitionRef.current.start();
        setIsListening(true);
    };

    const stopListening = () => {
        if (recognitionRef.current) recognitionRef.current.stop();
        setIsListening(false);
    };

    return { isListening, supported, startListening, stopListening };
}

// ── Text-to-Speech ─────────────────────────────────────
function speakText(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\*\*/g, '').replace(/[#•🌍✈️🏛️📶💰🛡️🎉😌💼🧗🤖✅🍽️🛵🏠💡🇹🇭🇻🇳🇮🇳🇮🇩]/g, '');
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
}

export default function AIChat() {
    const [messages, setMessages] = useState(() => {
        const saved = storage.getChatHistory();
        return saved.length > 0 ? saved : [
            { role: 'assistant', content: "Hey there, Nomad! 🌍✈️ I'm your AI travel advisor. Ask me anything about destinations, budgets, WiFi quality, famous places, or nomad life. You can also use the 🎤 mic button to speak your questions and 🔊 to hear my answers!" }
        ];
    });
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [autoSpeak, setAutoSpeak] = useState(true);
    const [speakingMsgId, setSpeakingMsgId] = useState(null);
    const chatEndRef = useRef(null);
    const { isListening, supported: micSupported, startListening, stopListening } = useSpeechRecognition();

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        storage.setChatHistory(messages);
    }, [messages]);

    const sendMessage = async (text) => {
        const msg = text || input.trim();
        if (!msg) return;

        const newMessages = [...messages, { role: 'user', content: msg }];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        const res = await chatWithAI(msg, newMessages);
        const updated = [...newMessages, { role: 'assistant', content: res.text }];
        setMessages(updated);
        setLoading(false);

        if (autoSpeak && res.text) {
            speakText(res.text);
            setSpeakingMsgId(updated.length - 1);
        }
    };

    const handleMicClick = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening((transcript) => {
                setInput(transcript);
                // Auto-send after voice input
                setTimeout(() => sendMessage(transcript), 300);
            });
        }
    };

    const handleSpeakMsg = (text, idx) => {
        if (speakingMsgId === idx) {
            stopSpeaking();
            setSpeakingMsgId(null);
        } else {
            speakText(text);
            setSpeakingMsgId(idx);
        }
    };

    const clearChat = () => {
        stopSpeaking();
        const initial = [{ role: 'assistant', content: "Chat cleared! 🧹 How can I help you plan your next adventure?" }];
        setMessages(initial);
        storage.setChatHistory(initial);
    };

    return (
        <div className="ai-chat">
            <div className="page-header">
                <h1>🤖 AI Chat Assistant</h1>
                <p>Ask anything about destinations, budgets, famous places, or nomad life — type or speak!</p>
            </div>

            <div className="chat-container glass-card">
                <div className="chat-toolbar">
                    <button className={`btn-icon ${autoSpeak ? 'active-voice' : ''}`} onClick={() => { setAutoSpeak(!autoSpeak); if (autoSpeak) stopSpeaking(); }} title={autoSpeak ? 'Auto-speak ON' : 'Auto-speak OFF'}>
                        {autoSpeak ? <MdVolumeUp /> : <MdVolumeOff />}
                    </button>
                    <span className="chat-toolbar-label">{autoSpeak ? '🔊 Auto-speak ON' : '🔇 Auto-speak OFF'}</span>
                    {isListening && <span className="listening-badge">🎤 Listening...</span>}
                </div>

                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            className={`chat-msg ${msg.role}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="chat-avatar">{msg.role === 'assistant' ? '🤖' : '👤'}</div>
                            <div className="chat-bubble">
                                <div className="chat-text" dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }} />
                                {msg.role === 'assistant' && (
                                    <button className="voice-play-btn" onClick={() => handleSpeakMsg(msg.content, i)} title="Listen to this message">
                                        {speakingMsgId === i ? <MdVolumeOff /> : <MdVolumeUp />}
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {loading && (
                        <div className="chat-msg assistant">
                            <div className="chat-avatar">🤖</div>
                            <div className="chat-bubble">
                                <div className="typing-indicator">
                                    <span /><span /><span />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                <div className="chat-suggestions">
                    {suggestions.map(s => (
                        <button key={s} className="chip" onClick={() => sendMessage(s)}>{s}</button>
                    ))}
                </div>

                <div className="chat-input-area">
                    {micSupported && (
                        <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={handleMicClick} title={isListening ? 'Stop listening' : 'Speak your question'}>
                            {isListening ? <MdMicOff /> : <MdMic />}
                        </button>
                    )}
                    <input
                        className="chat-input"
                        placeholder={isListening ? "Listening... speak now" : "Ask me anything about travel..."}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                        disabled={loading}
                    />
                    <button className="chat-send-btn" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
                        <MdSend />
                    </button>
                </div>

                <button className="chat-clear" onClick={clearChat}>Clear Chat</button>
            </div>
        </div>
    );
}

function formatMessage(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>');
}
