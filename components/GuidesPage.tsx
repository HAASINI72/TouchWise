

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone, Edit2, Trash2, Plus, PhoneCall, Camera, Zap, RotateCw, Check, Delete, Smartphone, ArrowLeft, User as UserIcon, Wifi, Signal, Battery } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ICONS } from '../constants'; // Assuming ICONS has USER and PLUS_CIRCLE
import { EmergencyContact } from '../types';
import { VoiceMicButton } from './VoiceMicButton';

const GuidesPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { t } = useAppContext();
    const navigate = useNavigate();

    const renderGuide = () => {
        switch (id) {
            case 'contacts':
                return <ContactsGuide />;
            case 'camera':
                return <CameraGuide />;
            case 'video':
                return <VideoCallGuide />;
            case 'payments':
                return <PaymentsGuide />;
            default:
                return <div className="text-center">Guide not found.</div>;
        }
    };

    return (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="container mx-auto p-4 max-w-5xl"
        >
             <button onClick={() => navigate(-1)} className="mb-6 premium-btn-secondary py-3 px-6 text-sm font-extrabold flex items-center space-x-2 shadow-md">
                <span className="text-xl">&larr;</span>
                <span>Back to Home</span>
            </button>
            <div className="premium-card p-6 md:p-10 shadow-[0_15px_35px_rgba(15,118,110,0.06)] relative overflow-hidden">
                <h1 className="text-3xl md:text-4xl font-black text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#0F766E] tracking-tight leading-tight relative z-10">{t('guides', id, 'title')}</h1>
                <p className="text-[#64748B] font-medium text-center mb-10 relative z-10">{t('guides', id, 'desc')}</p>
                <div className="relative z-10">
                    {renderGuide()}
                </div>
            </div>
        </motion.div>
    );
};

// Phone Bezel Wrapper Component
const PhoneSimulator: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => {
    const [time, setTime] = useState('10:15 AM');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            setTime(`${hours}:${minutes} ${ampm}`);
        };
        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative p-3 bg-gray-950 rounded-[44px] shadow-2xl border-4 border-gray-800 aspect-[9/18.5] w-full max-w-[320px] mx-auto overflow-hidden transition-all duration-300 hover:scale-[1.02]">
            {/* Speaker & Sensor Notch (Dynamic Island layout) */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-black rounded-full z-50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-900 rounded-full mr-1.5"></div>
                <div className="w-7 h-1 bg-gray-900 rounded-full"></div>
            </div>
            
            {/* Screen Frame */}
            <div className="w-full h-full bg-gray-100 rounded-[34px] overflow-hidden flex flex-col border border-gray-900 relative">
                {/* Status Bar */}
                <div className="h-8 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-5 flex items-center justify-between text-[11px] font-bold text-gray-800 select-none z-40 pt-1">
                    <div>{time}</div>
                    <div className="flex items-center space-x-1.5 select-none text-gray-700">
                        <Signal className="w-3.5 h-3.5" />
                        <Wifi className="w-3.5 h-3.5" />
                        <Battery className="w-4 h-4" />
                    </div>
                </div>
                
                {/* App Screen Content */}
                <div className={`flex-grow flex flex-col min-h-0 overflow-hidden relative ${className || ''}`}>
                    {children}
                </div>
                
                {/* Bottom Home Indicator */}
                <div className="h-3 bg-white/95 backdrop-blur-sm border-t border-gray-50 flex items-center justify-center z-40 pb-0.5">
                    <div className="w-20 h-1 bg-gray-300 rounded-full"></div>
                </div>
            </div>
        </div>
    );
};


const ContactsGuide = () => {
    const [screen, setScreen] = useState<'list' | 'add' | 'edit'>('list');
    const [contacts, setContacts] = useState<EmergencyContact[]>([
        { id: '1', name: 'Home', phone: '111-222-3333' },
        { id: '2', name: 'Doctor Smith', phone: '555-019-2831' },
        { id: '3', name: 'Sarah (Daughter)', phone: '123-456-7890' }
    ]);
    const [editingContactId, setEditingContactId] = useState<string | null>(null);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [justUpdatedId, setJustUpdatedId] = useState<string | null>(null);
    const [callingStatus, setCallingStatus] = useState<string | null>(null);

    const handleKeyPress = (key: string) => {
        if (phone.length < 12) {
             setPhone(prev => prev.length === 3 || prev.length === 7 ? prev + '-' + key : prev + key);
        }
    };
    
    const handleDeleteDigit = () => setPhone(prev => prev.slice(0, -1));

    const handleStartAdd = () => {
        setEditingContactId(null);
        setName('');
        setPhone('');
        setScreen('add');
    };

    const handleStartEdit = (contact: EmergencyContact) => {
        setEditingContactId(contact.id);
        setName(contact.name);
        setPhone(contact.phone);
        setScreen('edit');
    };

    const handleSaveNew = () => {
        if (name && phone) {
            const newId = Date.now().toString();
            setContacts(prev => [...prev, { id: newId, name, phone }]);
            setName('');
            setPhone('');
            setJustUpdatedId(newId);
            setScreen('list');
            setTimeout(() => setJustUpdatedId(null), 1500);
        }
    };

    const handleUpdateExisting = () => {
        if (editingContactId && name && phone) {
            setContacts(prev => prev.map(c => c.id === editingContactId ? { ...c, name, phone } : c));
            const id = editingContactId;
            setEditingContactId(null);
            setName('');
            setPhone('');
            setJustUpdatedId(id);
            setScreen('list');
            setTimeout(() => setJustUpdatedId(null), 1500);
        }
    };

    const handleDeleteContact = () => {
        if (editingContactId) {
            setContacts(prev => prev.filter(c => c.id !== editingContactId));
            setEditingContactId(null);
            setName('');
            setPhone('');
            setScreen('list');
        }
    };

    const handleSimulateCall = (contactName: string) => {
        setCallingStatus(`Calling ${contactName}...`);
        setTimeout(() => setCallingStatus(null), 2500);
    };

    return (
        <div className="md:grid md:grid-cols-2 md:gap-12 items-start">
            <div className="space-y-6 text-[#64748B]">
                <div className="p-4 bg-[#F0FDFA] border border-[#CCFBF1] rounded-2xl">
                    <h3 className="font-extrabold text-lg text-[#0F766E] mb-1 flex items-center gap-2">
                        <Smartphone className="w-5 h-5" /> Contacts & Calling Guide
                    </h3>
                    <p className="text-[#0D9488] text-sm font-medium">
                        Follow these simple steps or practice them directly inside the interactive phone simulator on the right!
                    </p>
                </div>

                <div className="space-y-5">
                    <div className="flex gap-3 items-start">
                        <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center font-bold shrink-0 text-sm shadow-sm">1</span>
                        <div>
                            <h4 className="font-extrabold text-base text-[#1F2937] mb-1">View Your Contacts</h4>
                            <p className="text-sm leading-relaxed">
                                See your saved contact list. Tap the green call button to make a call, or tap the blue <strong>Edit</strong> button on any contact card to view or modify details.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3 items-start">
                        <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center font-bold shrink-0 text-sm shadow-sm">2</span>
                        <div>
                            <h4 className="font-extrabold text-base text-[#1F2937] mb-1">Add a New Contact</h4>
                            <p className="text-sm leading-relaxed">
                                Tap the blue <strong>+ Add Contact</strong> button at the bottom of the simulator. Type the contact's name, use the number keypad to dial their number, and tap <strong>"Save Contact"</strong>.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3 items-start">
                        <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center font-bold shrink-0 text-sm shadow-sm">3</span>
                        <div>
                            <h4 className="font-extrabold text-base text-[#1F2937] mb-1">Edit an Existing Contact</h4>
                            <p className="text-sm leading-relaxed">
                                To update a contact's name or number, tap the <strong>Edit</strong> button next to their name. Change the text in the name field or use the keypad to update the phone number, then tap <strong>"Update Contact"</strong>.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3 items-start">
                        <span className="w-8 h-8 rounded-full bg-[#0F766E] text-white flex items-center justify-center font-bold shrink-0 text-sm shadow-sm">4</span>
                        <div>
                            <h4 className="font-extrabold text-base text-[#1F2937] mb-1">Delete a Contact</h4>
                            <p className="text-sm leading-relaxed">
                                If you wish to remove a contact, open their edit screen by tapping <strong>Edit</strong>, then tap the red <strong>"Delete Contact"</strong> button at the bottom.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 md:mt-0">
                <PhoneSimulator className="bg-slate-50 h-full">
                    {callingStatus && (
                        <div className="absolute inset-0 bg-slate-900/90 text-white z-50 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
                            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 mb-4 animate-pulse">
                                <PhoneCall className="w-10 h-10" />
                            </div>
                            <p className="text-xl font-black mb-2">{callingStatus}</p>
                            <p className="text-sm text-emerald-300 font-semibold">Simulated Call Active</p>
                        </div>
                    )}

                    {screen === 'list' && (
                        <div className="flex flex-col h-full bg-slate-50">
                            <header className="p-3 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white flex items-center justify-between shadow-sm">
                                <h2 className="font-extrabold text-base tracking-tight">Contacts ({contacts.length})</h2>
                                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">Simulator</span>
                            </header>

                            <main className="flex-1 overflow-y-auto p-3 space-y-2.5">
                                {contacts.length === 0 ? (
                                    <div className="text-center py-10 text-gray-400 font-semibold text-xs">
                                        No contacts saved yet.<br />Tap + below to add one!
                                    </div>
                                ) : (
                                    contacts.map(c => (
                                        <div 
                                            key={c.id} 
                                            className={`p-2.5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-2 shadow-sm ${
                                                justUpdatedId === c.id 
                                                    ? 'bg-emerald-100 border-emerald-400 scale-[1.02]' 
                                                    : 'bg-white border-gray-200 hover:border-teal-300'
                                            }`}
                                        >
                                            <div className="flex items-center space-x-2 min-w-0 flex-1">
                                                <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-sm shrink-0">
                                                    {c.name.charAt(0).toUpperCase() || <UserIcon className="w-4 h-4" />}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="font-extrabold text-gray-800 text-xs truncate">{c.name}</p>
                                                    <p className="text-[11px] font-semibold text-gray-500 truncate">{c.phone}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1 shrink-0">
                                                <button 
                                                    onClick={() => handleSimulateCall(c.name)}
                                                    className="w-7 h-7 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center justify-center text-xs font-bold transition-all"
                                                    title="Call"
                                                >
                                                    <Phone className="w-3.5 h-3.5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleStartEdit(c)}
                                                    className="px-2 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 text-[11px] font-bold flex items-center gap-1 transition-all"
                                                    title="Edit Contact"
                                                >
                                                    <Edit2 className="w-3 h-3" /> Edit
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </main>

                            <footer className="p-3 bg-white border-t border-gray-100 flex justify-center">
                                <button 
                                    onClick={handleStartAdd} 
                                    className="px-4 py-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white rounded-full font-extrabold text-xs shadow-md hover:shadow-lg flex items-center gap-1.5 transition-all hover:scale-105"
                                >
                                    <span className="text-base">+</span> Add Contact
                                </button>
                            </footer>
                        </div>
                    )}

                    {(screen === 'add' || screen === 'edit') && (
                        <div className="flex flex-col h-full bg-slate-50 text-gray-800">
                            <header className="p-2.5 bg-white border-b border-gray-200 flex items-center justify-between">
                                <button 
                                    onClick={() => setScreen('list')} 
                                    className="text-teal-700 font-bold text-xs flex items-center gap-1 hover:underline"
                                >
                                    ← Back
                                </button>
                                <h3 className="font-extrabold text-xs text-gray-800">
                                    {screen === 'add' ? 'New Contact' : 'Edit Contact'}
                                </h3>
                                <div className="w-8"></div>
                            </header>

                            <main className="p-2.5 flex-1 flex flex-col items-center justify-start space-y-2 overflow-y-auto">
                                <div className="w-full">
                                    <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider block mb-0.5">
                                        Contact Name
                                    </label>
                                    <div className="relative flex items-center">
                                        <input 
                                            type="text" 
                                            placeholder="Full Name (e.g. John)" 
                                            value={name} 
                                            onChange={e => setName(e.target.value)} 
                                            className="w-full pl-2.5 pr-8 py-1.5 bg-white border border-gray-300 rounded-lg text-center font-bold text-xs focus:outline-none focus:ring-2 focus:ring-teal-500" 
                                        />
                                        <div className="absolute right-1">
                                            <VoiceMicButton 
                                                size="sm" 
                                                onTranscript={(text) => setName(prev => prev ? `${prev} ${text}` : text)}
                                                placeholderPrompt="Dictate contact name:"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="w-full">
                                    <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider block mb-0.5">
                                        Phone Number
                                    </label>
                                    <div className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-center font-extrabold text-base h-9 flex items-center justify-center text-teal-800">
                                        {phone || <span className="text-gray-300 text-xs font-normal">Tap keypad below</span>}
                                    </div>
                                </div>

                                <div className="w-full grid grid-cols-3 gap-1 pt-1">
                                    {'123456789'.split('').map(key => (
                                        <button 
                                            key={key} 
                                            onClick={() => handleKeyPress(key)} 
                                            className="py-1.5 bg-white border border-gray-200 rounded text-sm font-extrabold text-gray-700 hover:bg-teal-50 active:scale-95 transition-all"
                                        >
                                            {key}
                                        </button>
                                    ))}
                                    <div />
                                    <button 
                                        onClick={() => handleKeyPress('0')} 
                                        className="py-1.5 bg-white border border-gray-200 rounded text-sm font-extrabold text-gray-700 hover:bg-teal-50 active:scale-95 transition-all"
                                    >
                                        0
                                    </button>
                                    <button 
                                        onClick={handleDeleteDigit} 
                                        className="py-1.5 bg-rose-50 border border-rose-200 rounded text-xs font-extrabold text-rose-600 hover:bg-rose-100 active:scale-95 transition-all flex items-center justify-center"
                                    >
                                        <Delete className="w-4 h-4" />
                                    </button>
                                </div>
                            </main>

                            <footer className="p-2.5 bg-white border-t border-gray-200 space-y-1">
                                {screen === 'add' ? (
                                    <button 
                                        onClick={handleSaveNew} 
                                        disabled={!name.trim() || !phone.trim()} 
                                        className="w-full py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white font-extrabold rounded-lg text-xs transition-all shadow"
                                    >
                                        Save Contact
                                    </button>
                                ) : (
                                    <>
                                        <button 
                                            onClick={handleUpdateExisting} 
                                            disabled={!name.trim() || !phone.trim()} 
                                            className="w-full py-1.5 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white font-extrabold rounded-lg text-xs transition-all shadow"
                                        >
                                            Update Contact
                                        </button>
                                        <button 
                                            onClick={handleDeleteContact} 
                                            className="w-full py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-extrabold rounded-lg text-xs transition-all"
                                        >
                                            Delete Contact
                                        </button>
                                    </>
                                )}
                            </footer>
                        </div>
                    )}
                </PhoneSimulator>
            </div>
        </div>
    );
};


const CameraGuide = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    useEffect(() => {
        let active = true;
        const getCamera = async () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            try {
                const newStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode } });
                if(active) {
                    setStream(newStream);
                    if (videoRef.current) {
                        videoRef.current.srcObject = newStream;
                    }
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                showToast("Camera support restricted in preview iframe. Open in a new tab!");
            }
        };
        getCamera();

        return () => {
            active = false;
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [facingMode]);
    
    const handleFlip = () => setFacingMode(prev => prev === 'user' ? 'environment' : 'user');

    return (
        <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
            <div className="space-y-4 text-[#64748B]">
                <h3 className="font-extrabold text-2xl text-[#1F2937]">Practice Camera</h3>
                <p className="text-[#64748B] leading-relaxed text-base">This is a safe space to practice. No photos or videos are saved. Use the buttons to flip the camera or pretend to take a picture.</p>
            </div>
             <div className="mt-8 md:mt-0 relative">
                <PhoneSimulator className="bg-black justify-between h-full relative">
                    <div className="relative w-full h-full flex-grow bg-gray-900 flex items-center justify-center">
                        {stream ? (
                            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
                        ) : (
                            <div className="text-center p-4">
                                <Camera className="w-10 h-10 text-gray-400 mx-auto" />
                                <p className="text-gray-400 text-xs mt-2">Camera Preview Frame</p>
                            </div>
                        )}
                        
                        {/* Elegant custom toast notification */}
                        {toastMessage && (
                            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#0F766E]/95 text-white text-[11px] font-semibold px-4 py-2 rounded-full shadow-lg z-50 text-center w-5/6 transition-all duration-300">
                                {toastMessage}
                            </div>
                        )}
                    </div>
                    <div className="flex justify-around items-center p-4 bg-black/90">
                        <button onClick={() => showToast('Flash enabled! (Simulation)')} className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-xl transition-colors" title="Flash"><Zap className="w-5 h-5" /></button>
                        <button onClick={() => showToast('Photo taken! (Simulation)')} className="w-16 h-16 bg-white hover:bg-gray-100 rounded-full border-4 border-gray-600 transition-transform active:scale-95" title="Capture Photo"></button>
                        <button onClick={handleFlip} className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-xl transition-colors" title="Flip Camera"><RotateCw className="w-5 h-5" /></button>
                    </div>
                </PhoneSimulator>
            </div>
        </div>
    );
};

const VideoCallGuide = () => {
    const [callState, setCallState] = useState<'incoming' | 'active' | 'ended'>('incoming');

    const IncomingCall = () => (
        <div className="flex flex-col h-full text-white bg-gray-800 text-center justify-between p-8">
            <div>
                <p className="font-semibold text-sm">Incoming Call...</p>
                <h2 className="text-3xl font-bold mt-2">Sarah</h2>
            </div>
            <div className="flex justify-around items-center">
                 <button onClick={() => setCallState('ended')} className="flex flex-col items-center gap-1">
                     <div className="w-16 h-16 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white transform rotate-[135deg] shadow-lg transition-transform active:scale-95">
                         <Phone className="w-7 h-7" />
                     </div>
                    <span className="text-xs font-bold">Decline</span>
                </button>
                <button onClick={() => setCallState('active')} className="flex flex-col items-center gap-1">
                    <div className="w-16 h-16 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95">
                        <PhoneCall className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-bold">Accept</span>
                </button>
            </div>
        </div>
    );
    
    const ActiveCall = () => (
        <div className="relative w-full h-full bg-gray-700 flex items-center justify-center">
            <p className="text-white text-sm font-bold">Call in progress...</p>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex">
                <button onClick={() => setCallState('ended')} className="p-4 rounded-full bg-red-500 hover:bg-red-600 text-white transform rotate-[135deg] shadow-lg">
                    <Phone className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
    
    const EndedCall = () => (
        <div className="flex flex-col h-full items-center justify-center text-center p-8 bg-gray-200">
            <h2 className="text-2xl font-bold text-gray-700">Call Ended</h2>
            <button onClick={() => setCallState('incoming')} className="mt-6 bg-[#0F766E] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#14B8A6]">Practice Again</button>
        </div>
    );

    return (
        <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
             <div className="space-y-4 text-[#64748B]">
                <h3 className="font-extrabold text-2xl text-[#1F2937]">Simulated Call</h3>
                <p className="text-[#64748B] leading-relaxed text-base">Practice answering or declining a video call. Once in a call, you can try muting your microphone or turning off your camera. No real call will be made.</p>
            </div>
            <div className="mt-8 md:mt-0">
                <PhoneSimulator className="h-full">
                    {callState === 'incoming' && <IncomingCall />}
                    {callState === 'active' && <ActiveCall />}
                    {callState === 'ended' && <EndedCall />}
                </PhoneSimulator>
            </div>
        </div>
    );
};


const PaymentsGuide = () => {
    const [step, setStep] = useState(1);
    const [amount, setAmount] = useState('');
    const [pin, setPin] = useState('');

    const reset = () => {
        setStep(1);
        setAmount('');
        setPin('');
    }

    return (
        <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
             <div className="space-y-4 text-[#64748B]">
                <h3 className="font-extrabold text-2xl text-[#1F2937]">Practice Payments</h3>
                <p className="text-[#64748B] leading-relaxed text-base">Follow the steps on the phone simulator to safely practice sending money. This is a simulation, and no real money is involved at any point.</p>
            </div>
            <div className="mt-8 md:mt-0">
                <PhoneSimulator className="text-center justify-between h-full bg-gray-50">
                    {step === 1 && (
                        <div className="flex flex-col h-full justify-center space-y-3 p-6">
                            <h3 className="text-lg font-semibold text-gray-700">Send Money To:</h3>
                            <button onClick={() => setStep(2)} className="w-full p-3 bg-[#0F766E] text-white rounded-lg font-semibold hover:bg-[#14B8A6]">Phone Number</button>
                            <button onClick={() => setStep(2)} className="w-full p-3 bg-[#0F766E] text-white rounded-lg font-semibold hover:bg-[#14B8A6]">Bank Account</button>
                            <button onClick={() => setStep(2)} className="w-full p-3 bg-[#0F766E] text-white rounded-lg font-semibold hover:bg-[#14B8A6]">Scan QR</button>
                        </div>
                    )}
                     {step === 2 && (
                        <div className="flex flex-col h-full justify-between p-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700 mb-4">Enter Amount</h3>
                                <input type="number" placeholder="$0.00" value={amount} onChange={e => setAmount(e.target.value)} className="w-full text-4xl text-center p-2 border-b-2 bg-transparent focus:outline-none" />
                            </div>
                            <button onClick={() => amount && setStep(3)} disabled={!amount} className="w-full p-3 bg-green-500 text-white rounded-lg font-semibold disabled:bg-gray-300">Proceed</button>
                        </div>
                    )}
                     {step === 3 && (
                        <div className="flex flex-col h-full justify-between p-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700 mb-4">Enter PIN</h3>
                                <div className="flex justify-center space-x-3">
                                    {[...Array(4)].map((_, i) => (
                                        <div key={i} className={`w-4 h-4 rounded-full border-2 ${pin.length > i ? 'bg-gray-700 border-gray-700' : 'border-gray-400'}`}></div>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1 p-2">
                                {'1234567890'.split('').map(key => <button key={key} onClick={() => pin.length < 4 && setPin(pin + key)} className="p-3 bg-gray-200 rounded-md text-xl">{key}</button>)}
                                <button onClick={() => setPin(pin.slice(0, -1))} className="p-3 bg-gray-200 rounded-md text-xl col-start-3">&lt;</button>
                            </div>
                            <button onClick={() => pin.length === 4 && setStep(4)} disabled={pin.length < 4} className="w-full p-3 bg-green-500 text-white rounded-lg font-semibold disabled:bg-gray-300">Submit</button>
                        </div>
                    )}
                    {step === 4 && (
                        <div className="flex flex-col h-full justify-center items-center p-6 bg-green-100">
                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white text-4xl mb-4 shadow-md">
                                <Check className="w-10 h-10 stroke-[3]" />
                            </div>
                            <h3 className="text-2xl font-bold text-green-800">Success!</h3>
                            <p className="text-lg text-green-600">${amount} sent.</p>
                            <button onClick={reset} className="w-full mt-10 p-3 bg-[#0F766E] text-white rounded-lg font-semibold hover:bg-[#14B8A6]">Done</button>
                        </div>
                    )}
                </PhoneSimulator>
            </div>
        </div>
    );
};

export default GuidesPage;