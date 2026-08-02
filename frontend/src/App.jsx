import IncidentPage from "./pages/IncidentPage";
import "./styles/app.css";

function App() {
    return (
        <div className="app-container">
            <header className="app-header">
                <div className="app-logo">IQ</div>

                <div>
                    <h1>IncidentIQ</h1>
                    <p>AI-Powered Incident Analysis</p>
                </div>
            </header>

            <IncidentPage />
        </div>
    );
}

export default App;