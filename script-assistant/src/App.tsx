import { useState, useRef, useEffect } from 'react'
import './App.css'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Send, Sparkles, Video, Copy, RefreshCw } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface Tool {
  name: string
  segment: string
}

const tools: Tool[] = [
  { name: 'Lover Art', segment: 'Creative Design Tools' },
  { name: 'Base 44', segment: 'Development Tools' },
  { name: 'Bhendi AI', segment: 'AI Assistants' },
  { name: 'Light PDF', segment: 'PDF Editors' },
  { name: 'Vercept', segment: 'Analytics Tools' },
  { name: 'Prommpt AI', segment: 'AI Writing Tools' }
]

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Namaste! Main aapki YouTube video scripting mein help karunga. Aap mujhe bataiye ki aapko kaisa hook chahiye aur main aapke liye perfect Hinglish script banaunga!'
    }
  ])
  const [input, setInput] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedScript, setGeneratedScript] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const generateHook = () => {
    const hooks = [
      `Kya aapko pata hai ki internet par kuch aise tools hain jo bilkul underrated hain? Aaj main aapko ${tools.length} aise gems dikhaunga jo aapki productivity ko 10x kar denge!`,
      `Agar aap sochte hain ki aapne sab kuch dekh liya hai, toh ruk jaiye! Aaj main aapko ${tools.length} aise tools bataunga jo shayad aapne kabhi sune bhi nahi honge, lekin ye aapki life change kar denge!`,
      `Dosto, aaj ka video thoda different hai. Main aapko ${tools.length} aise hidden gems dikhane wala hoon jo bahut kam log jaante hain. Trust me, ye tools aapke kaam ko bahut easy bana denge!`,
      `Imagine karo agar aapke paas aise tools ho jo aapka kaam half time mein kar de? Aaj main exactly wahi dikhane wala hoon - ${tools.length} underrated tools jo game-changers hain!`,
      `Ye video dekhne ke baad aap sochoge ki ye tools pehle kyu nahi mile! Aaj main ${tools.length} aise amazing tools share karunga jo bilkul underrated hain but super powerful!`
    ]
    return hooks[Math.floor(Math.random() * hooks.length)]
  }

  const generateSegmentIntro = (tool: Tool) => {
    const intros = [
      `Pehla tool hai ${tool.name}, jo ${tool.segment} category mein ek hidden gem hai.`,
      `Ab baat karte hain ${tool.name} ki - ye ${tool.segment} mein bahut useful hai.`,
      `Next up hai ${tool.name}, aur ye ${tool.segment} ke liye perfect hai.`,
      `Aur ab dekho ${tool.name} ko - ${tool.segment} mein ye tool kamaal ka hai.`,
      `Chalo ab explore karte hain ${tool.name}, jo ${tool.segment} category ka ek amazing tool hai.`
    ]
    return intros[Math.floor(Math.random() * intros.length)]
  }

  const generateFullScript = () => {
    const hook = generateHook()
    const segments = tools.map(tool => generateSegmentIntro(tool)).join('\n\n')
    const outro = `Toh dosto, ye the ${tools.length} underrated tools jo main aapke saath share karna chahta tha. Agar aapko ye video pasand aaya toh like karna mat bhulna, aur agar aap bhi aise tools jaante hain toh comment mein zaroor batana. Aur haan, subscribe kar lo taaki aapko aisi aur videos milti rahe. Milte hain next video mein, tab tak ke liye bye!`
    
    return `${hook}\n\n${segments}\n\n${outro}`
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsGenerating(true)

    setTimeout(() => {
      let response = ''
      
      if (input.toLowerCase().includes('hook') || input.toLowerCase().includes('intro') || input.toLowerCase().includes('start')) {
        response = generateHook()
      } else if (input.toLowerCase().includes('full script') || input.toLowerCase().includes('complete script') || input.toLowerCase().includes('pura script')) {
        response = generateFullScript()
        setGeneratedScript(response)
      } else if (input.toLowerCase().includes('segment') || input.toLowerCase().includes('tool')) {
        const randomTool = tools[Math.floor(Math.random() * tools.length)]
        response = generateSegmentIntro(randomTool)
      } else if (input.toLowerCase().includes('outro') || input.toLowerCase().includes('end') || input.toLowerCase().includes('conclusion')) {
        response = `Toh dosto, ye the ${tools.length} underrated tools jo main aapke saath share karna chahta tha. Agar aapko ye video pasand aaya toh like karna mat bhulna, aur agar aap bhi aise tools jaante hain toh comment mein zaroor batana. Aur haan, subscribe kar lo taaki aapko aisi aur videos milti rahe. Milte hain next video mein, tab tak ke liye bye!`
      } else {
        response = `Main samajh gaya! Aap mujhse keh sakte hain:\n- "Generate a hook" - Video ka opening hook\n- "Generate full script" - Complete video script\n- "Generate segment intro" - Kisi tool ka intro\n- "Generate outro" - Video ka ending\n\nKya aap chahte hain ki main aapke liye kuch specific generate karun?`
      }

      const assistantMessage: Message = { role: 'assistant', content: response }
      setMessages(prev => [...prev, assistantMessage])
      setIsGenerating(false)
    }, 1000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const generateNewScript = () => {
    const script = generateFullScript()
    setGeneratedScript(script)
    const assistantMessage: Message = { 
      role: 'assistant', 
      content: script
    }
    setMessages(prev => [...prev, assistantMessage])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto p-4 max-w-7xl">
        <div className="mb-6 text-center py-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Video className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Script Assistant
            </h1>
            <Sparkles className="w-10 h-10 text-pink-600" />
          </div>
          <p className="text-gray-600 text-lg">
            YouTube Video Scripting Helper - Hinglish Edition
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-semibold">Chat with AI</h2>
              </div>
              
              <ScrollArea className="h-96 mb-4 pr-4" ref={scrollRef}>
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-md p-4 rounded-lg ${
                          message.role === 'user'
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                          {message.role === 'assistant' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0"
                              onClick={() => copyToClipboard(message.content)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isGenerating && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 p-4 rounded-lg">
                        <div className="flex gap-2">
                          <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSend()
                    }
                  }}
                  placeholder="Type your message... (e.g., 'Generate a hook' or 'Generate full script')"
                  className="resize-none"
                  rows={3}
                />
                <Button
                  onClick={handleSend}
                  disabled={isGenerating || !input.trim()}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Quick Actions</h2>
              </div>
              
              <div className="space-y-3">
                <Button
                  onClick={() => {
                    setInput('Generate a hook for my video')
                    handleSend()
                  }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Generate Hook
                </Button>
                
                <Button
                  onClick={generateNewScript}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Generate Full Script
                </Button>
                
                <Button
                  onClick={() => {
                    setInput('Generate an outro for my video')
                    handleSend()
                  }}
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                >
                  Generate Outro
                </Button>
              </div>
            </Card>

            <Card className="p-6 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Your Tools</h2>
              <div className="space-y-3">
                {tools.map((tool, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="font-medium text-sm">{tool.name}</div>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {tool.segment}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 shadow-lg bg-gradient-to-br from-purple-100 to-pink-100">
              <h3 className="font-semibold mb-2 text-purple-900">Pro Tips</h3>
              <ul className="text-sm space-y-2 text-purple-800">
                <li>• Ask for specific parts of your script</li>
                <li>• Generate multiple versions and pick the best</li>
                <li>• Copy scripts directly to your clipboard</li>
                <li>• Mix Hinglish naturally for better engagement</li>
              </ul>
            </Card>
          </div>
        </div>

        {generatedScript && (
          <Card className="mt-6 p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Generated Script</h2>
              <Button
                onClick={() => copyToClipboard(generatedScript)}
                variant="outline"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy Script
              </Button>
            </div>
            <Separator className="mb-4" />
            <div className="bg-gray-50 p-4 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm font-mono">{generatedScript}</pre>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default App
