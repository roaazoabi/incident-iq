// import IncidentForm from "../components/IncidentForm";
//
// function IncidentPage() {
//     return (
//         <div className="container">
//             <h1>IncidentIQ</h1>
//
//             <p className="subtitle">AI-Powered Incident Analysis</p>
//
//             <IncidentForm />
//         </div>
//     );
// }
//
// export default IncidentPage;
import IncidentForm from "../components/IncidentForm";
import "../styles/incident.css";

function IncidentPage() {
    return (
        <main className="incident-page">
            <section className="intro-section">
                <h2>Analyze a Production Incident</h2>

                <p>
                    Choose one input method: upload a supported file or fill
                    in the text fields.
                </p>
            </section>

            <IncidentForm />
        </main>
    );
}

export default IncidentPage;