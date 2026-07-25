import { useState, useRef, useEffect } from 'react';
import {
  Video, VideoOff, Mic, MicOff, PhoneOff, Monitor,
  Shield, CheckCircle2, Clock, AlertCircle
} from 'lucide-react';
import Header from '../components/layout/Header';
import GlassCard from '../components/ui/GlassCard';
import TrustScore from '../components/ui/TrustScore';
import Timeline from '../components/ui/Timeline';
import { toast } from '../components/ui/Toast';
import { cn } from '../lib/utils';

type CallState = 'idle' | 'connecting' | 'active' | 'completed';

const verificationSteps = [
  { id: 1, label: 'Identity Check', description: 'Face match with ID', status: 'completed' as const },
  { id: 2, label: 'Liveness Test', description: 'Blink & turn head', status: 'active' as const },
  { id: 3, label: 'Document Scan', description: 'Hold ID to camera', status: 'pending' as const },
  { id: 4, label: 'Verification', description: 'AI analysis', status: 'pending' as const },
];

export default function VideoVerification() {
  const [callState, setCallState] = useState<CallState>('idle');
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [trustScore, setTrustScore] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (callState === 'active') {
      timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
      // Animate trust score
      let s = 0;
      const scoreTimer = setInterval(() => {
        s += 2;
        setTrustScore(Math.min(s, 82));
        if (s >= 82) clearInterval(scoreTimer);
      }, 50);
      return () => { clearInterval(timerRef.current); clearInterval(scoreTimer); };
    }
    return () => clearInterval(timerRef.current);
  }, [callState]);

  const startCall = async () => {
    setCallState('connecting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setTimeout(() => setCallState('active'), 1500);
    } catch {
      toast({ type: 'warning', title: 'Camera not available', message: 'Using demo mode without camera access.' });
      setTimeout(() => setCallState('active'), 1500);
    }
  };

  const endCall = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    }
    clearInterval(timerRef.current);
    setCallState('completed');
    toast({ type: 'success', title: 'Verification Complete!', message: 'Your identity has been verified successfully.' });
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div>
      <Header title="Video KYC" subtitle="Identity verification via live video call" />
      <div className="p-8">
        {callState === 'idle' && (
          <div className="max-w-2xl mx-auto">
            <GlassCard className="p-8 text-center" glow="primary">
              <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6 animate-float">
                <Video size={36} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-[#F9FAFB] mb-2">Video KYC Verification</h3>
              <p className="text-[#A1A1AA] mb-8 max-w-md mx-auto">
                Complete your identity verification with a live video call. The process takes about 5 minutes.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: <Shield size={20} className="text-emerald-400" />, label: 'Secure & Encrypted' },
                  { icon: <Clock size={20} className="text-amber-400" />, label: '~5 Minutes' },
                  { icon: <CheckCircle2 size={20} className="text-blue-400" />, label: 'AI Powered' },
                ].map(item => (
                  <div key={item.label} className="p-4 rounded-xl bg-[#0D1117]/60 border border-[#2D3748]/40 flex flex-col items-center gap-2">
                    {item.icon}
                    <span className="text-xs text-[#A1A1AA] font-medium">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="text-left mb-8 space-y-3">
                <p className="text-sm font-semibold text-[#F9FAFB]">Before you start:</p>
                {['Ensure good lighting on your face', 'Have your government ID ready', 'Use a stable internet connection', 'Allow camera and microphone access'].map(tip => (
                  <div key={tip} className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                    <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />
                    {tip}
                  </div>
                ))}
              </div>

              <button onClick={startCall} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                <Video size={18} /> Start Video Verification
              </button>
            </GlassCard>
          </div>
        )}

        {(callState === 'connecting' || callState === 'active') && (
          <div className="grid grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Main Video */}
            <div className="col-span-2 flex flex-col gap-4">
              <GlassCard className="relative overflow-hidden aspect-video">
                {/* Officer video (placeholder) */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1A1F2E] to-[#0D1117] flex items-center justify-center">
                  {callState === 'connecting' ? (
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full border-2 border-emerald-500/40 border-t-emerald-500 animate-spin mx-auto mb-4" />
                      <p className="text-[#A1A1AA]">Connecting to officer...</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500/30 to-emerald-600/30 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-3">
                        <span className="text-3xl font-bold text-emerald-400">KO</span>
                      </div>
                      <p className="text-[#F9FAFB] font-semibold">KYC Officer</p>
                      <p className="text-xs text-[#A1A1AA]">FlowFi Verification Team</p>
                    </div>
                  )}
                </div>

                {/* Self video */}
                <div className="absolute bottom-4 right-4 w-36 h-24 rounded-xl overflow-hidden border-2 border-[#2D3748]/60 bg-[#0D1117]">
                  <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                  {!videoOn && (
                    <div className="absolute inset-0 bg-[#0D1117] flex items-center justify-center">
                      <VideoOff size={20} className="text-[#A1A1AA]" />
                    </div>
                  )}
                </div>

                {/* Timer */}
                {callState === 'active' && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D1117]/80 border border-red-500/30">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-sm font-mono text-[#F9FAFB]">{formatTime(elapsed)}</span>
                  </div>
                )}
              </GlassCard>

              {/* Controls */}
              {callState === 'active' && (
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => setMicOn(!micOn)}
                    className={cn('w-12 h-12 rounded-full flex items-center justify-center transition-all', micOn ? 'bg-[#2D3748]/60 hover:bg-[#2D3748]' : 'bg-red-500/20 border border-red-500/40')}
                  >
                    {micOn ? <Mic size={18} className="text-[#F9FAFB]" /> : <MicOff size={18} className="text-red-400" />}
                  </button>
                  <button
                    onClick={endCall}
                    className="w-14 h-14 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-all shadow-lg shadow-red-500/30"
                  >
                    <PhoneOff size={20} className="text-white" />
                  </button>
                  <button
                    onClick={() => setVideoOn(!videoOn)}
                    className={cn('w-12 h-12 rounded-full flex items-center justify-center transition-all', videoOn ? 'bg-[#2D3748]/60 hover:bg-[#2D3748]' : 'bg-red-500/20 border border-red-500/40')}
                  >
                    {videoOn ? <Video size={18} className="text-[#F9FAFB]" /> : <VideoOff size={18} className="text-red-400" />}
                  </button>
                  <button className="w-12 h-12 rounded-full bg-[#2D3748]/60 hover:bg-[#2D3748] flex items-center justify-center transition-all">
                    <Monitor size={18} className="text-[#F9FAFB]" />
                  </button>
                </div>
              )}
            </div>

            {/* Side Panel */}
            <div className="flex flex-col gap-4">
              <GlassCard className="p-5">
                <p className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-4">Verification Steps</p>
                <Timeline steps={verificationSteps} orientation="vertical" />
              </GlassCard>

              {callState === 'active' && (
                <GlassCard className="p-5 flex flex-col items-center" glow="primary">
                  <p className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-4">Live Trust Score</p>
                  <TrustScore score={trustScore} size="lg" />
                  <p className="text-xs text-[#A1A1AA] mt-3 text-center">Score updates in real-time as verification progresses</p>
                </GlassCard>
              )}

              <GlassCard className="p-5">
                <div className="flex items-start gap-2">
                  <AlertCircle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    This session is recorded and encrypted. By continuing, you consent to identity verification.
                  </p>
                </div>
              </GlassCard>
            </div>
          </div>
        )}

        {callState === 'completed' && (
          <div className="max-w-2xl mx-auto">
            <GlassCard className="p-10 text-center" glow="primary">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                <CheckCircle2 size={40} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-[#F9FAFB] mb-2">Verification Successful!</h3>
              <p className="text-[#A1A1AA] mb-8">Your identity has been verified. Your loan application will now proceed to the next stage.</p>
              <div className="flex justify-center mb-8">
                <TrustScore score={82} size="lg" />
              </div>
              <button onClick={() => setCallState('idle')} className="btn-primary px-8">
                Back to Dashboard
              </button>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
