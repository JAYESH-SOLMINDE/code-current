import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { generateRoomId } from '../utils/helpers';

export default function LandingPage() {
  const [roomId, setRoomId] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleJoin = () => {
    if (!roomId.trim()) { setError('Please enter a Room ID'); return; }
    if (!username.trim()) { setError('Please enter your name'); return; }
    navigate(`/room/${roomId.trim()}`, { state: { username: username.trim() } });
  };

  const handleGenerate = () => {
    setRoomId(generateRoomId());
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #1e1e2e 0%, #2a1a3e 100%)' }}>

      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full opacity-10"
          style={{ background: '#6366f1', filter: 'blur(80px)' }} />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-10"
          style={{ background: '#3b82f6', filter: 'blur(80px)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-bold mb-3"
          >
            <span style={{ color: '#6366f1' }}>Co</span>
            <span className="text-white">de </span>
            <span style={{ color: '#3b82f6' }}>Current</span>
          </motion.h1>
          <p className="text-sm tracking-widest uppercase"
            style={{ color: '#888' }}>
            Code, Chat & Collaborate. It's all in sync.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8 shadow-2xl"
          style={{ background: '#2a2a3c', border: '1px solid #3a3a4c' }}>

          <h2 className="text-xl font-semibold text-white mb-6">
            Join a Room
          </h2>

          {error && (
            <div className="mb-4 px-4 py-2 rounded-lg text-sm"
              style={{ background: '#3f1a1a', color: '#f87171', border: '1px solid #7f2020' }}>
              {error}
            </div>
          )}

          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm mb-2" style={{ color: '#aaa' }}>
              Your Name
            </label>
            <input
              type="text"
              placeholder="e.g. Alex"
              value={username}
              onChange={e => { setUsername(e.target.value); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleJoin()}
              className="w-full px-4 py-3 rounded-lg outline-none text-white placeholder-gray-500 transition-all"
              style={{
                background: '#1e1e2e',
                border: '1px solid #3a3a4c',
              }}
            />
          </div>

          {/* Room ID */}
          <div className="mb-2">
            <label className="block text-sm mb-2" style={{ color: '#aaa' }}>
              Room ID
            </label>
            <input
              type="text"
              placeholder="Enter or generate a room ID"
              value={roomId}
              onChange={e => { setRoomId(e.target.value); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleJoin()}
              className="w-full px-4 py-3 rounded-lg outline-none text-white placeholder-gray-500"
              style={{
                background: '#1e1e2e',
                border: '1px solid #3a3a4c',
              }}
            />
          </div>

          {/* Generate link */}
          <button
            onClick={handleGenerate}
            className="text-sm mb-6 hover:underline transition-all"
            style={{ color: '#6366f1' }}
          >
            ✨ Generate a unique Room ID
          </button>

          {/* Join button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleJoin}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #3b82f6)',
            }}
          >
            Join Room →
          </motion.button>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: '#555' }}>
          No account needed. Just enter a name and room ID.
        </p>
      </motion.div>
    </div>
  );
}