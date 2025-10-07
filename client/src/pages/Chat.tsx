import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
// @ts-ignore - types provided by package
import data from '@emoji-mart/data'
// @ts-ignore
import Picker from '@emoji-mart/react'

const socket = io('/')

export default function Chat(){
  const [messages, setMessages] = useState<string[]>([])
  const [text, setText] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)

  useEffect(() => {
    const onMsg = (m: string) => setMessages((prev) => [...prev, m])
    socket.on('chat:message', onMsg)
    return () => {
      socket.off('chat:message', onMsg)
    }
  }, [])

  const send = () => {
    if (!text.trim()) return
    socket.emit('chat:message', text)
    setText('')
  }

  return (
    <div className="grid grid-rows-[1fr_auto] h-[70vh] rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur border border-black/5 dark:border-white/5 overflow-hidden">
      <div className="p-4 overflow-auto space-y-2">
        {messages.map((m,i)=> (
          <div key={i} className="px-3 py-2 rounded-xl bg-black/5 dark:bg-white/5 w-fit max-w-[70%]">{m}</div>
        ))}
      </div>
      <div className="p-3 border-t border-black/5 dark:border-white/5">
        <div className="flex items-center gap-2">
          <button onClick={()=> setShowEmoji(v=>!v)} className="px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5">😊</button>
          <input value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message" className="flex-1 px-3 py-2 rounded-xl bg-transparent border border-black/10 dark:border-white/10"/>
          <button onClick={send} className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900">Send</button>
        </div>
        {showEmoji && (
          <div className="mt-2">
            <Picker data={data} onEmojiSelect={(e: any)=> setText(t=> t + (e.native || ''))} />
          </div>
        )}
      </div>
    </div>
  )
}
