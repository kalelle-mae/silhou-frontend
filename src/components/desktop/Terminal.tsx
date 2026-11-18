import { useState, useEffect, useRef } from 'react'
import { filesAPI, TextFile } from '../../services/files'

interface TerminalProps {
  isOpen: boolean
  onClose: () => void
}

interface CommandHistory {
  command: string
  output: string[]
  error?: boolean
}

export const Terminal = ({ isOpen, onClose }: TerminalProps) => {
  const [history, setHistory] = useState<CommandHistory[]>([])
  const [currentCommand, setCurrentCommand] = useState('')
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [currentPath] = useState('~/diaries')
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setHistory([
        {
          command: '',
          output: [
            'Silhou Terminal v1.0',
            'Type "help" for available commands',
            '',
          ],
        },
      ])
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const executeCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim()
    if (!trimmedCmd) return

    // Add to command history
    setCommandHistory([...commandHistory, trimmedCmd])
    setHistoryIndex(-1)

    const parts = trimmedCmd.split(' ')
    const command = parts[0].toLowerCase()
    const args = parts.slice(1)

    let output: string[] = []
    let error = false

    try {
      switch (command) {
        case 'help':
          output = [
            'Available commands:',
            '  ls              - List all diary files',
            '  cat <file>      - View diary content',
            '  touch <file>    - Create new diary',
            '  echo <text>     - Write text to console',
            '  rm <file>       - Delete diary',
            '  clear           - Clear terminal',
            '  date            - Show current date',
            '  whoami          - Show current user',
            '  pwd             - Show current directory',
            '  help            - Show this help message',
            '',
            'Tips: All diary files must end with .txt',
          ]
          break

        case 'ls':
          const lsData = await filesAPI.getAllFiles()
          if (lsData.success && lsData.files) {
            if (lsData.files.length === 0) {
              output = ['No diaries found. Use "touch <filename>.txt" to create one.']
            } else {
              output = [
                `Total ${lsData.files.length} file(s)`,
                '',
                ...lsData.files.map((f: TextFile) => {
                  const date = new Date(f.updated_at).toLocaleDateString()
                  const size = f.content.length + ' bytes'
                  return `${date.padEnd(12)} ${size.padEnd(12)} ${f.filename}`
                }),
              ]
            }
          } else {
            output = ['Error: Failed to list files']
            error = true
          }
          break

        case 'cat':
          if (args.length === 0) {
            output = ['Usage: cat <filename>']
            error = true
          } else {
            const filename = args.join(' ')
            const allFiles = await filesAPI.getAllFiles()
            if (allFiles.success && allFiles.files) {
              const file = allFiles.files.find((f: TextFile) => f.filename === filename)
              if (file) {
                const fileData = await filesAPI.getFile(file.id)
                if (fileData.success && fileData.file) {
                  output = [
                    `--- ${fileData.file.filename} ---`,
                    '',
                    fileData.file.content || '(empty)',
                    '',
                  ]
                } else {
                  output = [`Error: Could not read ${filename}`]
                  error = true
                }
              } else {
                output = [`Error: ${filename} not found`]
                error = true
              }
            }
          }
          break

        case 'touch':
          if (args.length === 0) {
            output = ['Usage: touch <filename.txt>']
            error = true
          } else {
            const filename = args.join(' ')
            if (!filename.endsWith('.txt')) {
              output = ['Error: Filename must end with .txt']
              error = true
            } else {
              const createData = await filesAPI.createFile(filename, '')
              if (createData.success) {
                output = [`Created: ${filename}`]
              } else {
                output = [createData.message || 'Error: Failed to create file']
                error = true
              }
            }
          }
          break

        case 'rm':
          if (args.length === 0) {
            output = ['Usage: rm <filename>']
            error = true
          } else {
            const filename = args.join(' ')
            const allFiles = await filesAPI.getAllFiles()
            if (allFiles.success && allFiles.files) {
              const file = allFiles.files.find((f: TextFile) => f.filename === filename)
              if (file) {
                const deleteData = await filesAPI.deleteFile(file.id)
                if (deleteData.success) {
                  output = [`Deleted: ${filename}`]
                } else {
                  output = [deleteData.message || 'Error: Failed to delete file']
                  error = true
                }
              } else {
                output = [`Error: ${filename} not found`]
                error = true
              }
            }
          }
          break

        case 'echo':
          output = [args.join(' ')]
          break

        case 'clear':
          setHistory([])
          setCurrentCommand('')
          return

        case 'date':
          output = [new Date().toString()]
          break

        case 'whoami':
          output = ['silhou-user']
          break

        case 'pwd':
          output = [currentPath]
          break

        case 'exit':
          onClose()
          return

        default:
          output = [`Command not found: ${command}`, 'Type "help" for available commands']
          error = true
      }
    } catch (err) {
      output = [`Error executing command: ${command}`]
      error = true
      console.error('Terminal error:', err)
    }

    setHistory([...history, { command: trimmedCmd, output, error }])
    setCurrentCommand('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(currentCommand)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1)
        setHistoryIndex(newIndex)
        setCurrentCommand(commandHistory[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1)
          setCurrentCommand('')
        } else {
          setHistoryIndex(newIndex)
          setCurrentCommand(commandHistory[newIndex])
        }
      }
    }
  }

  if (!isOpen) return null

  return (
    <div className="absolute left-1/2 top-1/2 z-40 flex h-[600px] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 transform flex-col">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#F692C8]/30 bg-gradient-to-b from-[#1E0D1C] to-[#320F30] shadow-2xl backdrop-blur-xl">
        {/* Title Bar */}
        <div className="flex items-center justify-between border-b border-[#F692C8]/20 bg-gradient-to-r from-[#613053]/80 to-[#7C4964]/80 px-6 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <svg className="h-6 w-6 text-[#EADCE7]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>
            </svg>
            <span className="font-semibold text-[#EADCE7]">Terminal - {currentPath}</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-500/80 text-lg font-bold text-white transition-colors hover:bg-red-600"
          >
            ×
          </button>
        </div>

        {/* Terminal Output */}
        <div
          ref={terminalRef}
          className="flex-1 overflow-y-auto p-4 font-mono text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((entry, index) => (
            <div key={index} className="mb-2">
              {entry.command && (
                <div className="flex gap-2">
                  <span className="text-[#F692C8]">$</span>
                  <span className="text-[#EADCE7]">{entry.command}</span>
                </div>
              )}
              {entry.output.map((line, lineIndex) => (
                <div
                  key={lineIndex}
                  className={`${entry.error ? 'text-red-400' : 'text-[#D6B5CB]'} ${
                    entry.command ? 'ml-4' : ''
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          ))}

          {/* Current Input Line */}
          <div className="flex gap-2">
            <span className="text-[#F692C8]">$</span>
            <input
              ref={inputRef}
              type="text"
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-[#EADCE7] outline-none"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="border-t border-[#F692C8]/20 bg-[#1E0D1C]/80 px-4 py-2">
          <div className="flex items-center justify-between text-xs text-[#D6B5CB]">
            <span>Silhou Diary Terminal</span>
            <span>Press Ctrl+C to cancel | Type "exit" to close</span>
          </div>
        </div>
      </div>
    </div>
  )
}
