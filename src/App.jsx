import "./App.css"

function Header({ surname }) {
  return (
    <header className="header-section">
      <h1>{surname}</h1>
    </header>
  )
}

function Box({ subjectCode }) {
  return (
    <div className="box-wrapper">
      {subjectCode}
    </div>
  )
}

function App() {
  return (
    <div className="main-container">
      <Header surname="Guevarra" />
      <Box subjectCode="CPEITEL" />
    </div>
  )
}

export default App
