import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdChat, MdClose, MdSend, MdMic, MdMicOff, MdVolumeUp } from 'react-icons/md';
import { chatWithAI } from '../utils/ai';
import { usePreferences, extractCitiesFromText } from '../context/PreferenceContext';
import { storage } from '../utils/storage';
import './FloatingChat.css';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function speakText(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\*\*/g, '').replace(/[#•🌍✈️🏛️📶💰🛡️🎉😌💼🧗🤖✅🍽️🛵🏠💡]/g, '');
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 0.95; u.lang = 'en-US';
    window.speechSynthesis.speak(u);
}

export default function FloatingChat() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState(() => {
        const saved = storage.getChatHistory();
        return saved.length > 0 ? saved : [
            { role: 'assistant', content: "Hey there, Nomad! 🌍 I'm NomadAI — your personal travel advisor.\n\nI can help you with:\n• 🏙️ City recommendations worldwide\n• 🏛️ Famous places & hidden gems\n• 💰 Budget planning & savings tips\n• 📅 Daily itineraries\n• 📶 WiFi & connectivity info\n\nTo give you the best advice, let me ask: **Where are you thinking of going? What's your budget?** Or just say \"I'm confused\" and I'll help you figure it out! 😊" }
        ];
    });
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const chatEndRef = useRef(null);
    const recRef = useRef(null);
    const { pushInsight, addAICities } = usePreferences();

    useEffect(() => {
        if (SpeechRecognition) {
            const r = new SpeechRecognition();
            r.continuous = false; r.interimResults = false; r.lang = 'en-US';
            recRef.current = r;
        }
    }, []);

    useEffect(() => {
        if (open) chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, open]);

    useEffect(() => { storage.setChatHistory(messages); }, [messages]);

    const send = async (text) => {
        const msg = text || input.trim();
        if (!msg) return;
        const newMsgs = [...messages, { role: 'user', content: msg }];
        setMessages(newMsgs);
        setInput('');
        setLoading(true);

        const res = await chatWithAI(msg, newMsgs);
        const updated = [...newMsgs, { role: 'assistant', content: res.text }];
        setMessages(updated);
        setLoading(false);

        // Auto-speak response
        if (res.text) speakText(res.text);

        // ── Real-time updates to all pages ──
        // Extract mentioned cities and push to context
        const mentionedCities = extractCitiesFromText(res.text);
        if (mentionedCities.length > 0) {
            addAICities(mentionedCities);
        }
        // Push latest insight so dashboard updates
        pushInsight(res.text);
    };

    const handleMic = () => {
        if (!recRef.current) return;
        if (listening) { recRef.current.stop(); setListening(false); return; }
        recRef.current.onresult = (e) => { const t = e.results[0][0].transcript; setInput(t); setListening(false); setTimeout(() => send(t), 200); };
        recRef.current.onerror = () => setListening(false);
        recRef.current.onend = () => setListening(false);
        recRef.current.start();
        setListening(true);
    };

    return (
        <>
            <AnimatePresence>
                {open && (
                    <motion.div className="fc-panel glass-card" initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} transition={{ duration: 0.25 }}>
                        <div className="fc-header">
                            <span>🤖 AI Assistant</span>
                            <button className="btn-icon" onClick={() => setOpen(false)}><MdClose /></button>
                        </div>
                        <div className="fc-messages">
                            {messages.map((m, i) => (
                                <div key={i} className={`fc-msg ${m.role}`}>
                                    <div className="fc-bubble" dangerouslySetInnerHTML={{ __html: m.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
                                    {m.role === 'assistant' && (
                                        <button className="fc-speak-btn" onClick={() => speakText(m.content)} title="Listen"><MdVolumeUp /></button>
                                    )}
                                </div>
                            ))}
                            {loading && <div className="fc-msg assistant"><div className="fc-bubble fc-typing"><span /><span /><span /></div></div>}
                            <div ref={chatEndRef} />
                        </div>
                        <div className="fc-input-area">
                            {recRef.current && (
                                <button className={`fc-mic ${listening ? 'active' : ''}`} onClick={handleMic}>
                                    {listening ? <MdMicOff /> : <MdMic />}
                                </button>
                            )}
                            <input className="fc-input" placeholder={listening ? "Listening..." : "Ask anything..."} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} disabled={loading} />
                            <button className="fc-send" onClick={() => send()} disabled={loading || !input.trim()}><MdSend /></button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button className="fc-fab" onClick={() => setOpen(!open)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                {open ? <MdClose /> : <MdChat />}
            </motion.button>
        </>
    );
}
