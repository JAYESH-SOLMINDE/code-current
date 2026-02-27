import { useEffect, useRef, useCallback } from 'react';
import MonacoEditor from '@monaco-editor/react';
import { Socket } from 'socket.io-client';

interface EditorSettings {
  fontSize: number;
  fontFamily: string;
  theme: string;
  language: string;
}

interface EditorProps {
  filename: string;
  content: string;
  settings: EditorSettings;
  socket: Socket | null;
  roomId: string;
  username: string;
  onChange: (filename: string, content: string) => void;
}

export default function Editor({
  filename, content, settings, socket, roomId, username, onChange
}: EditorProps) {
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRemoteChange = useRef(false);

  useEffect(() => {
    if (!socket) return;

    const handleCodeChange = ({ filename: changedFile, content: newContent }: {
      filename: string; content: string;
    }) => {
      if (changedFile === filename) {
        isRemoteChange.current = true;
        onChange(changedFile, newContent);
      }
    };

    socket.on('code-change', handleCodeChange);
    return () => { socket.off('code-change', handleCodeChange); };
  }, [socket, filename, onChange]);

  const handleEditorChange = useCallback((value: string | undefined) => {
    if (isRemoteChange.current) {
      isRemoteChange.current = false;
      return;
    }

    const newContent = value || '';
    onChange(filename, newContent);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      socket?.emit('code-change', { roomId, filename, content: newContent });
    }, 300);
  }, [filename, roomId, socket, onChange]);

  const handleCursorChange = useCallback((e: any) => {
    socket?.emit('cursor-move', {
      roomId,
      username,
      cursor: e.position,
      color: '#6366f1',
    });
  }, [socket, roomId, username]);

  const downloadFile = () => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Editor toolbar */}
      <div className="flex items-center justify-between px-4 py-1 flex-shrink-0"
        style={{ background: '#1a1a2e', borderBottom: '1px solid #3a3a4c' }}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono" style={{ color: '#6366f1' }}>
            {filename}
          </span>
          <span className="text-xs px-2 py-0.5 rounded"
            style={{ background: '#2a2a3c', color: '#888' }}>
            {settings.language}
          </span>
        </div>
        <button
          onClick={downloadFile}
          className="text-xs px-3 py-1 rounded hover:opacity-80 transition-all"
          style={{ background: '#2a2a3c', color: '#aaa', border: '1px solid #3a3a4c' }}
        >
          ⬇ Download
        </button>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <MonacoEditor
          height="100%"
          language={settings.language}
          theme={settings.theme}
          value={content}
          onChange={handleEditorChange}
          onMount={(editor) => {
            editor.onDidChangeCursorPosition(handleCursorChange);
          }}
          options={{
            fontSize: settings.fontSize,
            fontFamily: settings.fontFamily,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            automaticLayout: true,
            tabSize: 2,
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            cursorBlinking: 'smooth',
            smoothScrolling: true,
            padding: { top: 16 },
          }}
        />
      </div>
    </div>
  );
}