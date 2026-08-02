import { useState } from "react";
import api from "../services/api";
import AnalysisResult from "./AnalysisResult";
import { useRef} from "react";
import { FaTrash, FaFileAlt } from "react-icons/fa";

function IncidentForm() {
    const [incidentDescription, setIncidentDescription] = useState("");
    const [logs, setLogs] = useState("");
    const [errorMessages, setErrorMessages] = useState("");
    const [deploymentNotes, setDeploymentNotes] = useState("");

    const [selectedFile, setSelectedFile] = useState(null);

    const [analysisResult, setAnalysisResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);

    const isTextInputUsed =
    incidentDescription ||
    logs ||
    errorMessages ||
    deploymentNotes;

    const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
        setSelectedFile(null);
        return;
    }

    const allowedExtensions = [".txt", ".log", ".md"];
    const extension = "." + file.name.split(".").pop().toLowerCase();

    if (!allowedExtensions.includes(extension)) {
        setError("Only .txt, .log and .md files are allowed.");

        e.target.value = "";
        setSelectedFile(null);

        return;
    }

    setError("");
    setSelectedFile(file);
};

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setLoading(true);
        setError("");
        let response;

        if (selectedFile) {
            const formData = new FormData();
            formData.append("incident_file", selectedFile);

            response = await api.post("/analyze-file", formData);
        } else {
            response = await api.post("/analyze", {
                incident_description: incidentDescription,
                logs: logs,
                error_messages: errorMessages,
                deployment_notes: deploymentNotes,
            });
        }

        setAnalysisResult(response.data);

    } catch (error) {
        console.error(error);

        setError(
            error.response?.data?.error ||
            "Something went wrong."
        );
    }
    finally {
    setLoading(false);
    }
};


    return (
        <form className="incident-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="incident-description">Incident Description</label>
                <textarea
                    id="incident-description"
                    rows="5"
                    value={incidentDescription}
                    onChange={(e) => setIncidentDescription(e.target.value)}
                    disabled={selectedFile !== null}
                    placeholder="Describe what happened and how the incident was discovered...">
                </textarea>
            </div>

            <div className="form-group">
                <label htmlFor="logs">Logs</label>
                <textarea
                    id="logs"
                    rows="5"
                    value={logs}
                    onChange={(e) => setLogs(e.target.value)}
                    disabled={selectedFile !== null}
                    placeholder="Write the logs content...">
                </textarea>
            </div>

            <div className="form-group">
                <label htmlFor="error-messages">Error Messages</label>
                <textarea
                    id="error-messages"
                    rows="5"
                    value={errorMessages}
                    onChange={(e) => setErrorMessages(e.target.value)}
                    disabled={selectedFile !== null}
                    placeholder="Write the error messages content...">
                </textarea>
            </div>

            <div className="form-group">
                <label htmlFor="deployment-notes">Deployment Notes</label>
                <textarea
                    id="deployment-notes"
                    rows="5"
                    value={deploymentNotes}
                    onChange={(e) => setDeploymentNotes(e.target.value)}
                    disabled={selectedFile !== null}
                    placeholder="Write the deployment-notes content...">
                </textarea>
            </div>

            <div className="file-upload-section">
                <label htmlFor="incident-file">Upload File</label>
                <input
                    ref={fileInputRef}
                    id="incident-file"
                    type="file"
                    accept=".txt,.log,.md"
                    onChange={handleFileChange}
                    disabled={Boolean(isTextInputUsed)}
                />
                <small>Supported formats: TXT, LOG and Markdown.</small>
                {selectedFile && (
                    <div className="selected-file">

                        <div className="file-info">
                            <FaFileAlt />
                            <span>{selectedFile.name}</span>
                        </div>

                        <button
                            type="button"
                            className="delete-file-button"
                            onClick={() => {
                                setSelectedFile(null);

                                if (fileInputRef.current) {
                                    fileInputRef.current.value = "";
                                }
                            }}
                        >
                            <FaTrash />
                        </button>

                    </div>
                )}
            </div>

            {loading && (
                <div className="spinner"></div>
            )}
            <button className="analyze-button" type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Analyze Incident"}
            </button>

            {error && (
                <div className="error-alert">
                    {error}
                </div>
            )}

            {analysisResult && (
                <AnalysisResult result={analysisResult} />
            )}
        </form>
    );
}

export default IncidentForm;