import { useState, useEffect } from 'react'
import { filesAPI, TextFile } from '../../services/files'

interface FileManagerProps {
  isOpen: boolean
  isMaximized?: boolean
  onClose: () => void
  onMinimize?: () => void
  onMaximize?: () => void
}

export const FileManager = ({ isOpen, isMaximized = false, onClose, onMinimize, onMaximize }: FileManagerProps) => {
  const [files, setFiles] = useState<TextFile[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedFile, setSelectedFile] = useState<TextFile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState('')
  const [newFileName, setNewFileName] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [isRenaming, setIsRenaming] = useState(false)
  const [renamingFile, setRenamingFile] = useState<TextFile | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [deletingFile, setDeletingFile] = useState<TextFile | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      loadFiles()
    }
  }, [isOpen])

  const loadFiles = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await filesAPI.getAllFiles()
      if (data.success && data.files) {
        setFiles(data.files)
      } else {
        setError('Failed to load files')
      }
    } catch (err) {
      setError('Error loading files')
      console.error('Error loading files:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateFile = async () => {
    if (!newFileName.trim()) {
      setError('Please enter a filename')
      return
    }

    if (!newFileName.endsWith('.txt')) {
      setError('Filename must end with .txt')
      return
    }

    setError('')
    try {
      const data = await filesAPI.createFile(newFileName.trim(), '')
      if (data.success && data.file) {
        setFiles([data.file, ...files])
        setNewFileName('')
        setIsCreating(false)
        setSelectedFile(data.file)
        setEditContent('')
        setIsEditing(true)
      } else {
        setError(data.message || 'Failed to create file')
      }
    } catch (err) {
      setError('Error creating file')
      console.error('Error creating file:', err)
    }
  }

  const handleSelectFile = async (file: TextFile) => {
    setSelectedFile(file)
    setEditContent(file.content)
    setIsEditing(true)
    setError('')
  }

  const handleSaveFile = async () => {
    if (!selectedFile) return

    setError('')
    try {
      const data = await filesAPI.updateFile(selectedFile.id, editContent)
      if (data.success && data.file) {
        setFiles(files.map(f => f.id === data.file!.id ? data.file! : f))
        setSelectedFile(data.file)
        setIsEditing(false)
      } else {
        setError(data.message || 'Failed to save file')
      }
    } catch (err) {
      setError('Error saving file')
      console.error('Error saving file:', err)
    }
  }

  const handleDeleteFile = (file: TextFile) => {
    setDeletingFile(file)
    setIsDeleting(true)
    setError('')
  }

  const confirmDelete = async () => {
    if (!deletingFile) return

    setError('')
    try {
      const data = await filesAPI.deleteFile(deletingFile.id)
      if (data.success) {
        setFiles(files.filter(f => f.id !== deletingFile.id))
        if (selectedFile?.id === deletingFile.id) {
          setSelectedFile(null)
          setIsEditing(false)
        }
        setIsDeleting(false)
        setDeletingFile(null)
      } else {
        setError(data.message || 'Failed to delete file')
      }
    } catch (err) {
      setError('Error deleting file')
      console.error('Error deleting file:', err)
    }
  }

  const handleRenameFile = async (file: TextFile) => {
    setRenamingFile(file)
    setRenameValue(file.filename)
    setIsRenaming(true)
    setError('')
  }

  const submitRename = async () => {
    if (!renamingFile || !renameValue.trim()) return
    
    if (renameValue === renamingFile.filename) {
      setIsRenaming(false)
      setRenamingFile(null)
      return
    }

    if (!renameValue.endsWith('.txt')) {
      setError('Filename must end with .txt')
      return
    }

    setError('')
    try {
      const data = await filesAPI.renameFile(renamingFile.id, renameValue.trim())
      if (data.success && data.file) {
        setFiles(files.map(f => f.id === data.file!.id ? data.file! : f))
        if (selectedFile?.id === renamingFile.id) {
          setSelectedFile(data.file)
        }
        setIsRenaming(false)
        setRenamingFile(null)
        setRenameValue('')
      } else {
        setError(data.message || 'Failed to rename file')
      }
    } catch (err) {
      setError('Error renaming file')
      console.error('Error renaming file:', err)
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Delete Confirmation Modal */}
      {isDeleting && deletingFile && (
        <div 
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsDeleting(false)
              setDeletingFile(null)
              setError('')
            }
          }}
        >
          <div className="w-full max-w-md rounded-xl border border-[#F692C8]/30 bg-gradient-to-b from-[#3D2537] to-[#261326] p-6 shadow-2xl">
            <h3 className="mb-4 text-lg font-semibold text-[#EADCE7]">Delete File</h3>
            <p className="mb-6 text-[#D6B5CB]">
              Are you sure you want to delete <span className="font-semibold text-[#F692C8]">{deletingFile.filename}</span>? This action cannot be undone.
            </p>
            {error && (
              <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2">
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 font-semibold text-white transition-transform hover:scale-105"
              >
                Delete
              </button>
              <button
                onClick={() => {
                  setIsDeleting(false)
                  setDeletingFile(null)
                  setError('')
                }}
                className="rounded-lg border border-[#F692C8]/30 px-4 py-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rename Modal */}
      {isRenaming && renamingFile && (
        <div 
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsRenaming(false)
              setRenamingFile(null)
              setRenameValue('')
              setError('')
            }
          }}
        >
          <div className="w-full max-w-md rounded-xl border border-[#F692C8]/30 bg-gradient-to-b from-[#3D2537] to-[#261326] p-6 shadow-2xl">
            <h3 className="mb-4 text-lg font-semibold text-[#EADCE7]">Rename File</h3>
            <input
              type="text"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              className="mb-4 w-full rounded-lg border border-[#F692C8]/30 bg-[#1E0D1C]/50 px-4 py-3 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitRename()
                if (e.key === 'Escape') {
                  setIsRenaming(false)
                  setRenamingFile(null)
                  setError('')
                }
              }}
            />
            {error && (
              <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2">
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={submitRename}
                className="flex-1 rounded-lg bg-gradient-to-r from-[#F692C8] to-[#7C4964] px-4 py-2 font-semibold text-[#1E0D1C] transition-transform hover:scale-105"
              >
                OK
              </button>
              <button
                onClick={() => {
                  setIsRenaming(false)
                  setRenamingFile(null)
                  setRenameValue('')
                  setError('')
                }}
                className="rounded-lg border border-[#F692C8]/30 px-4 py-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop for FileManager */}
      <div 
        className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className={`absolute z-40 flex transition-all ${
        isMaximized 
          ? 'bottom-16 left-4 right-4 top-4 h-auto w-auto' 
          : 'left-1/2 top-1/2 h-[600px] w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 transform'
      }`}>
        <div className="flex w-full overflow-hidden rounded-xl border border-[#F692C8]/30 bg-gradient-to-b from-[#3D2537]/95 to-[#261326]/95 shadow-2xl backdrop-blur-xl">
        {/* Sidebar - File List */}
        <div className="flex w-64 flex-col border-r border-[#F692C8]/20 bg-[#320F30]/50">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#F692C8]/20 p-4">
            <div className="flex items-center gap-3">
              {/* macOS Style Buttons - Left Corner */}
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
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#EADCE7]">Files</h3>
            </div>
            <button
              onClick={() => setIsCreating(true)}
              className="rounded-lg bg-[#F692C8]/20 p-2 transition-colors hover:bg-[#F692C8]/30"
              title="New File"
            >
              <svg className="h-4 w-4 text-[#F692C8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14m-7-7h14" />
              </svg>
            </button>
          </div>

          {/* File List */}
          <div className="flex-1 overflow-y-auto p-2">
            {loading ? (
              <div className="flex items-center justify-center p-4">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#F692C8] border-t-transparent"></div>
              </div>
            ) : files.length === 0 ? (
              <div className="p-4 text-center text-sm text-[#D6B5CB]">
                No files yet
              </div>
            ) : (
              files.map((file) => (
                <button
                  key={file.id}
                  onClick={() => handleSelectFile(file)}
                  className={`group mb-2 flex w-full items-center justify-between rounded-lg p-3 text-left transition-all ${
                    selectedFile?.id === file.id
                      ? 'bg-[#F692C8]/20 text-[#EADCE7]'
                      : 'text-[#D6B5CB] hover:bg-[#613053]/30'
                  }`}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
                      <path d="M14 2v6h6"/>
                      <path d="M9 13h6m-6 4h6"/>
                    </svg>
                    <span className="truncate text-sm">{file.filename}</span>
                  </div>
                  <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRenameFile(file)
                      }}
                      className="rounded p-1 hover:bg-[#F692C8]/20"
                      title="Rename"
                    >
                      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteFile(file)
                      }}
                      className="rounded p-1 hover:bg-red-500/20"
                      title="Delete"
                    >
                      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      </svg>
                    </button>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col">
          {/* Title Bar */}
          <div className="flex items-center justify-center border-b border-[#F692C8]/20 bg-gradient-to-r from-[#613053]/80 to-[#7C4964]/80 px-6 py-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <svg className="h-6 w-6 text-[#EADCE7]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 5h-8.586L9.707 3.293A.997.997 0 009 3H4c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V7c0-1.103-.897-2-2-2zM4 19V5h4.586l1.707 1.707A.997.997 0 0011 7h9v12H4z"/>
              </svg>
              <span className="font-semibold text-[#EADCE7]">
                {selectedFile ? selectedFile.filename : 'File Manager'}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {error && (
              <div className="border-b border-red-500/20 bg-red-500/10 px-6 py-3">
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            {isCreating ? (
              // Create New File Form
              <div className="flex flex-1 flex-col items-center justify-center p-8">
                <div className="w-full max-w-md rounded-xl border border-[#F692C8]/20 bg-[#320F30]/50 p-6">
                  <h3 className="mb-4 text-lg font-semibold text-[#EADCE7]">Create New File</h3>
                  <input
                    type="text"
                    value={newFileName}
                    onChange={(e) => setNewFileName(e.target.value)}
                    placeholder="filename.txt"
                    className="mb-4 w-full rounded-lg border border-[#F692C8]/30 bg-[#1E0D1C]/50 px-4 py-3 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]"
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateFile()}
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={handleCreateFile}
                      className="flex-1 rounded-lg bg-gradient-to-r from-[#F692C8] to-[#7C4964] px-4 py-2 font-semibold text-[#1E0D1C] transition-transform hover:scale-105"
                    >
                      Create
                    </button>
                    <button
                      onClick={() => {
                        setIsCreating(false)
                        setNewFileName('')
                        setError('')
                      }}
                      className="rounded-lg border border-[#F692C8]/30 px-4 py-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : selectedFile && isEditing ? (
              // Editor
              <div className="flex flex-1 flex-col p-6">
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="flex-1 resize-none rounded-lg border border-[#F692C8]/20 bg-[#1E0D1C]/50 p-4 font-mono text-sm text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]"
                  placeholder="Start typing..."
                />
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={handleSaveFile}
                    className="rounded-lg bg-gradient-to-r from-[#F692C8] to-[#7C4964] px-6 py-2 font-semibold text-[#1E0D1C] transition-transform hover:scale-105"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setSelectedFile(null)
                    }}
                    className="rounded-lg border border-[#F692C8]/30 px-6 py-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : selectedFile ? (
              // View Mode
              <div className="flex flex-1 flex-col p-6">
                <div className="flex-1 overflow-y-auto rounded-lg border border-[#F692C8]/20 bg-[#1E0D1C]/30 p-4">
                  <pre className="font-mono text-sm text-[#D6B5CB] whitespace-pre-wrap">{selectedFile.content || '(Empty file)'}</pre>
                </div>
                <div className="mt-4">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="rounded-lg bg-gradient-to-r from-[#F692C8] to-[#7C4964] px-6 py-2 font-semibold text-[#1E0D1C] transition-transform hover:scale-105"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              // Empty State
              <div className="flex flex-1 items-center justify-center p-8">
                <div className="text-center">
                  <svg className="mx-auto mb-4 h-16 w-16 text-[#613053]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 5h-8.586L9.707 3.293A.997.997 0 009 3H4c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V7c0-1.103-.897-2-2-2zM4 19V5h4.586l1.707 1.707A.997.997 0 0011 7h9v12H4z"/>
                  </svg>
                  <h3 className="mb-2 text-lg font-semibold text-[#D6B5CB]">No File Selected</h3>
                  <p className="text-sm text-[#613053]">Select a file from the sidebar or create a new one</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </>
  )
}
