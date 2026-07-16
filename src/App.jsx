import {useRef, useState} from 'react'
import './App.css'

function App() {
  const fileInputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const fileSizeInKB = (selectedFile.size / 1000).toFixed(1)

  function handleFileChange(event) {
    const file = event.target.files[0]
   
    if (!file) {
      return
    }
    if (file.type !== "application/pdf") {
      alert('Please select a PDF file.')
      event.target.value = ''
      setSelectedFile(null)
      return
    }
      setSelectedFile(file)
    }
  
  function handleUploadClick() {
    fileInputRef.current.click()
  }
  function handleRemoveFile() {
    setSelectedFile(null)
    fileInputRef.current.value = ''
  }

  return (
    <main>
      <h1>AI Financial Analyst</h1>

      <p>
        Upload a bank statement and receive AI-powered insights about your finances.
      </p>
      <input
        ref={fileInputRef}   
        type="file"
        accept=".pdf"
        style={{ display: "none" }}      
        onChange={handleFileChange}
      />

      <button onClick={handleUploadClick}>
        Upload Bank Statement
      </button>
      {selectedFile && ( 
        <div>
          <p>
          Selected file: {selectedFile.name}
          </p>

          <p>
            Selected file size: {fileSizeInKB} KB
          </p>

          
          <button onClick={handleRemoveFile}>
            Remove File
          </button>
        </div>
      )}
    </main>
  )

}

export default App
