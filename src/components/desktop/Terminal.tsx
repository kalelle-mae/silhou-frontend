import { useState, useEffect, useRef } from 'react'
import { filesAPI, TextFile } from '../../services/files'

interface TerminalProps {
  isOpen: boolean
  isMaximized?: boolean
  onClose: () => void
  onMinimize?: () => void
  onMaximize?: () => void
}

interface CommandHistory {
  command: string
  output: string[]
  error?: boolean
}

interface NanoEditorState {
  isOpen: boolean
  filename: string
  content: string
  fileId?: number
  isNewFile: boolean
}

export const Terminal = ({ isOpen, isMaximized = false, onClose, onMinimize, onMaximize }: TerminalProps) => {
  const [history, setHistory] = useState<CommandHistory[]>([])
  const [currentCommand, setCurrentCommand] = useState('')
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [currentPath] = useState('~/diaries')
  const [nanoEditor, setNanoEditor] = useState<NanoEditorState>({
    isOpen: false,
    filename: '',
    content: '',
    isNewFile: false,
  })
  const [nanoContent, setNanoContent] = useState('')
  const [modified, setModified] = useState(false)
  const [searchMode, setSearchMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nanoRef = useRef<HTMLTextAreaElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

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
    if (nanoEditor.isOpen && nanoRef.current) {
      nanoRef.current.focus()
    }
  }, [nanoEditor.isOpen])

  useEffect(() => {
    if (searchMode && searchRef.current) {
      searchRef.current.focus()
    }
  }, [searchMode])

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
            '',
            '╔═════════════════════╦═══════════════════════════════════╗',
            '║ Command             ║ Description                       ║',
            '╠═════════════════════╬═══════════════════════════════════╣',
            '║ ls                  ║ List all diary files              ║',
            '║ cat <file>          ║ View diary content                ║',
            '║ nano <file>         ║ Edit file with nano editor        ║',
            '║ touch <file>        ║ Create new diary                  ║',
            '║ echo <text>         ║ Write text to console             ║',
            '║ rm <file>           ║ Delete diary                      ║',
            '║ clear               ║ Clear terminal                    ║',
            '║ date                ║ Show current date                 ║',
            '║ whoami              ║ Show current user                 ║',
            '║ pwd                 ║ Show current directory            ║',
            '║ help                ║ Show this help message            ║',
            '╚═════════════════════╩═══════════════════════════════════╝',
            '',
            'Tips: All diary files must end with .txt',
          ]
          break

        case 'nano':
          if (args.length === 0) {
            output = ['Usage: nano <filename.txt>']
            error = true
          } else {
            const filename = args.join(' ')
            if (!filename.endsWith('.txt')) {
              output = ['Error: Filename must end with .txt']
              error = true
            } else {
              // Check if file exists
              const allFiles = await filesAPI.getAllFiles()
              if (allFiles.success && allFiles.files) {
                const file = allFiles.files.find((f: TextFile) => f.filename === filename)
                if (file) {
                  // Open existing file
                  const fileData = await filesAPI.getFile(file.id)
                  if (fileData.success && fileData.file) {
                    setNanoEditor({
                      isOpen: true,
                      filename: fileData.file.filename,
                      content: fileData.file.content,
                      fileId: fileData.file.id,
                      isNewFile: false,
                    })
                    setNanoContent(fileData.file.content)
                    setModified(false)
                    return
                  }
                } else {
                  // Create new file
                  setNanoEditor({
                    isOpen: true,
                    filename: filename,
                    content: '',
                    isNewFile: true,
                  })
                  setNanoContent('')
                  setModified(false)
                  return
                }
              }
            }
          }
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

  const handleNanoSave = async () => {
    try {
      if (nanoEditor.isNewFile) {
        // Create new file
        const data = await filesAPI.createFile(nanoEditor.filename, nanoContent)
        if (data.success) {
          setHistory([...history, { 
            command: `nano ${nanoEditor.filename}`, 
            output: [`[ Wrote ${nanoContent.length} bytes to ${nanoEditor.filename} ]`] 
          }])
          setModified(false)
          setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
        } else {
          setHistory([...history, { 
            command: `nano ${nanoEditor.filename}`, 
            output: [`Error: ${data.message || 'Failed to save file'}`],
            error: true
          }])
          setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
        }
      } else {
        // Update existing file
        if (nanoEditor.fileId) {
          const data = await filesAPI.updateFile(nanoEditor.fileId, nanoContent)
          if (data.success) {
            setHistory([...history, { 
              command: `nano ${nanoEditor.filename}`, 
              output: [`[ Wrote ${nanoContent.length} bytes to ${nanoEditor.filename} ]`] 
            }])
            setModified(false)
            setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
          } else {
            setHistory([...history, { 
              command: `nano ${nanoEditor.filename}`, 
              output: [`Error: ${data.message || 'Failed to save file'}`],
              error: true
            }])
            setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
          }
        }
      }
    } catch (err) {
      setHistory([...history, { 
        command: `nano ${nanoEditor.filename}`, 
        output: ['Error: Failed to save file'],
        error: true
      }])
      setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
    }
  }

  const handleNanoExit = () => {
    if (modified) {
      const confirmExit = window.confirm('Save modified buffer?')
      if (confirmExit) {
        handleNanoSave()
      } else {
        setHistory([...history, { 
          command: `nano ${nanoEditor.filename}`, 
          output: ['[ Cancelled ]'] 
        }])
        setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
      }
    } else {
      setHistory([...history, { 
        command: `nano ${nanoEditor.filename}`, 
        output: [] 
      }])
      setNanoEditor({ isOpen: false, filename: '', content: '', isNewFile: false })
    }
  }

  const handleNanoKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey) {
      if (e.key === 'o' || e.key === 'O') {
        // Ctrl+O - Save
        e.preventDefault()
        handleNanoSave()
      } else if (e.key === 'x' || e.key === 'X') {
        // Ctrl+X - Exit
        e.preventDefault()
        handleNanoExit()
      } else if (e.key === 'f' || e.key === 'F') {
        // Ctrl+F - Search
        e.preventDefault()
        setSearchMode(true)
      }
    }
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchMode(false)
      return
    }

    const textarea = nanoRef.current
    if (!textarea) return

    const text = textarea.value
    const query = searchQuery.toLowerCase()
    const index = text.toLowerCase().indexOf(query, textarea.selectionStart)

    if (index !== -1) {
      textarea.focus()
      textarea.setSelectionRange(index, index + searchQuery.length)
      setSearchMode(false)
      setSearchQuery('')
    } else {
      // Try from beginning
      const indexFromStart = text.toLowerCase().indexOf(query)
      if (indexFromStart !== -1) {
        textarea.focus()
        textarea.setSelectionRange(indexFromStart, indexFromStart + searchQuery.length)
        setSearchMode(false)
        setSearchQuery('')
      } else {
        alert('Not found')
        setSearchMode(false)
        setSearchQuery('')
      }
    }
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSearch()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setSearchMode(false)
      setSearchQuery('')
      nanoRef.current?.focus()
    }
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

  // Nano Editor View
  if (nanoEditor.isOpen) {
    const lines = nanoContent.split('\n').length
    const chars = nanoContent.length
    
    return (
      <div className="absolute left-1/2 top-1/2 z-40 flex h-[600px] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 transform flex-col">
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#F692C8]/30 bg-[#1E0D1C] shadow-2xl">
          {/* Nano Header */}
          <div className="border-b border-[#F692C8]/20 bg-[#320F30] px-4 py-2">
            <div className="flex items-center justify-between text-sm">
              {/* macOS Style Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handleNanoExit}
                  className="group/btn relative h-3 w-3 rounded-full bg-[#FF5F57] transition-all hover:bg-[#FF5F57]/80"
                  title="Close"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#8B0000] opacity-0 group-hover/btn:opacity-100">×</span>
                </button>
                <button
                  className="group/btn relative h-3 w-3 rounded-full bg-[#FFBD2E] transition-all hover:bg-[#FFBD2E]/80"
                  title="Minimize"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#995700] opacity-0 group-hover/btn:opacity-100">−</span>
                </button>
                <button
                  className="group/btn relative h-3 w-3 rounded-full bg-[#28C940] transition-all hover:bg-[#28C940]/80"
                  title="Maximize"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#006400] opacity-0 group-hover/btn:opacity-100">+</span>
                </button>
              </div>
              <span className="text-[#EADCE7]">{nanoEditor.filename}</span>
              <span className="text-[#D6B5CB]">{modified ? 'Modified' : ''}</span>
            </div>
          </div>

          {/* Nano Editor Area */}
          <div className="flex-1 overflow-hidden bg-[#1E0D1C]">
            <textarea
              ref={nanoRef}
              value={nanoContent}
              onChange={(e) => {
                setNanoContent(e.target.value)
                setModified(true)
              }}
              onKeyDown={handleNanoKeyDown}
              className="h-full w-full resize-none bg-transparent p-4 font-mono text-sm text-[#EADCE7] outline-none"
              spellCheck={false}
            />
          </div>

          {/* Search Bar */}
          {searchMode && (
            <div className="border-t border-[#F692C8]/20 bg-[#261326] px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#D6B5CB]">Search:</span>
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  className="flex-1 rounded border border-[#F692C8]/30 bg-[#1E0D1C] px-3 py-1 text-sm text-[#EADCE7] outline-none focus:border-[#F692C8]"
                  placeholder="Enter search term..."
                />
                <button
                  onClick={handleSearch}
                  className="rounded bg-[#F692C8] px-3 py-1 text-sm font-semibold text-[#1E0D1C] transition-colors hover:bg-[#D6B5CB]"
                >
                  Find
                </button>
                <button
                  onClick={() => {
                    setSearchMode(false)
                    setSearchQuery('')
                    nanoRef.current?.focus()
                  }}
                  className="rounded border border-[#F692C8]/30 px-3 py-1 text-sm text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Nano Bottom Bar */}
          <div className="border-t border-[#F692C8]/20 bg-[#320F30] px-4 py-2">
            <div className="mb-2 flex justify-between text-xs text-[#D6B5CB]">
              <span>line {lines}, col {chars}</span>
              <span>{chars} characters</span>
            </div>
            <div className="flex gap-8 text-xs">
              <div className="text-[#F692C8]">
                <span className="font-bold">^O</span> <span className="text-[#D6B5CB]">Save</span>
              </div>
              <div className="text-[#F692C8]">
                <span className="font-bold">^X</span> <span className="text-[#D6B5CB]">Exit</span>
              </div>
              <div className="text-[#F692C8]">
                <span className="font-bold">^F</span> <span className="text-[#D6B5CB]">Search</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Normal Terminal View
  return (
    <div className={`absolute z-40 flex flex-col transition-all ${
      isMaximized 
        ? 'bottom-16 left-4 right-4 top-4 h-auto w-auto' 
        : 'left-1/2 top-1/2 h-[600px] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 transform'
    }`}>
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#F692C8]/30 bg-gradient-to-b from-[#1E0D1C] to-[#320F30] shadow-2xl backdrop-blur-xl">
        {/* Title Bar */}
        <div className="flex items-center justify-between border-b border-[#F692C8]/20 bg-gradient-to-r from-[#613053]/80 to-[#7C4964]/80 px-6 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            {/* macOS Style Buttons */}
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="group/btn relative h-3 w-3 rounded-full bg-[#FF5F57] transition-all hover:bg-[#FF5F57]/80"
                title="Close"
              >
                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#8B0000] opacity-0 group-hover/btn:opacity-100">×</span>
              </button>
              <button
                onClick={onMinimize}
                className="group/btn relative h-3 w-3 rounded-full bg-[#FFBD2E] transition-all hover:bg-[#FFBD2E]/80"
                title="Minimize"
              >
                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#995700] opacity-0 group-hover/btn:opacity-100">−</span>
              </button>
              <button
                onClick={onMaximize}
                className="group/btn relative h-3 w-3 rounded-full bg-[#28C940] transition-all hover:bg-[#28C940]/80"
                title="Maximize"
              >
                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#006400] opacity-0 group-hover/btn:opacity-100">+</span>
              </button>
            </div>
            <svg className="h-6 w-6 text-[#EADCE7]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>
            </svg>
            <span className="font-semibold text-[#EADCE7]">Terminal - {currentPath}</span>
          </div>
        </div>

        {/* Terminal Output */}
        <div
          ref={terminalRef}
          className="flex-1 overflow-y-auto p-4 font-mono text-sm text-left"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((entry, index) => (
            <div key={index} className="mb-2 text-left">
              {entry.command && (
                <div className="flex gap-2 text-left">
                  <span className="text-[#F692C8]">$</span>
                  <span className="text-[#EADCE7]">{entry.command}</span>
                </div>
              )}
              {entry.output.map((line, lineIndex) => (
                <div
                  key={lineIndex}
                  className={`whitespace-pre text-left ${entry.error ? 'text-red-400' : 'text-[#D6B5CB]'} ${
                    entry.command ? '' : ''
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          ))}

          {/* Current Input Line */}
          <div className="flex gap-2 text-left">
            <span className="text-[#F692C8]">$</span>
            <input
              ref={inputRef}
              type="text"
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-[#EADCE7] outline-none text-left"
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
