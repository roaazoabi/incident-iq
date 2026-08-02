import SectionCard from "./SectionCard";

function AnalysisResult({ result }) {

    if (!result) {
        return null;
    }

    const exportMarkdown = () => {

        let markdown = "# Incident Report\n\n";

        markdown += "## Incident Summary\n\n";

        markdown += `${result.incident_summary}\n\n`;

        markdown += "## Timeline\n\n";

        result.timeline.forEach(item => {
            markdown += `- ${item}\n`;
        });

        markdown += `\n## Root Cause Hypotheses\n\n`;

        result.root_cause_hypotheses.forEach(h => {

            markdown += `### ${h.id} - ${h.title}\n\n`;

            markdown += `**Description:** ${h.description}\n\n`;

            markdown += `**Confidence:** ${h.confidence}\n\n`;

            markdown += `**Supporting Evidence**\n`;

            h.supporting_evidence.forEach(e => {
                markdown += `- ${e}\n`;
            });

            markdown += `\n**Contradicting Evidence**\n`;

            h.contradicting_evidence.forEach(e => {
                markdown += `- ${e}\n`;
            });

            markdown += `\n**Recommended Test:** ${h.recommended_test}\n\n`;
        });

        markdown += `\n## Evidence Table\n\n`;

        result.evidence_table.forEach((e) => {

            markdown += `### ${e.evidence}\n`;

            markdown += `- Type: ${e.type}\n`;

            markdown += `- Reliability: ${e.reliability}\n`;

            markdown += `- Supports: ${e.supports.join(", ")}\n`;

            markdown += `- Contradicts: ${e.contradicts.join(", ")}\n\n`;

        });

        markdown += `## Confidence Ranking\n\n`;

        result.confidence_ranking.forEach((item) => {

            markdown += `- ${item.hypothesis} (${item.confidence})\n`;

            markdown += `  - ${item.reason}\n`;

        });

        markdown += `\n## Bias and Fallacy Detector\n\n`;

        result.bias_and_fallacy_detector.forEach((item) => {

            markdown += `### ${item.name}\n`;

            markdown += `- Type: ${item.type}\n`;

            markdown += `- Description: ${item.description}\n`;

            markdown += `- Impact: ${item.impact}\n`;

            markdown += `- Mitigation: ${item.mitigation}\n\n`;

        });

        markdown += `## Risks\n\n`;

        result.risks.forEach(r => {
            markdown += `- ${r}\n`;
        });

        markdown += `\n## Recommended Actions\n\n`;

        result.recommended_actions.forEach(a => {
            markdown += `- ${a}\n`;
        });

        const blob = new Blob(
            [markdown],
            { type: "text/markdown" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "incident_report.md";

        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="analysis-container">

            <SectionCard title="Incident Summary">
                <p>{result.incident_summary}</p>
            </SectionCard>

            <SectionCard title="Timeline">
                <ul>
                    {result.timeline.map((item, index) => (
                        <li key={index}>
                            {item}
                        </li>
                    ))}
                </ul>
            </SectionCard>

            <SectionCard title="Root Cause Hypotheses">
                {result.root_cause_hypotheses.map((hypothesis) => (
                <SectionCard
                    key={hypothesis.id}
                    title={`${hypothesis.id} - ${hypothesis.title}`}
                >
                <div className="hypothesis-card">
                    <p><strong>Description:</strong> {hypothesis.description}</p>
                    <p>
                        <strong>Confidence:</strong>

                        <span
                            className={`confidence-badge ${hypothesis.confidence.toLowerCase()}`}
                        >
                            {hypothesis.confidence}
                        </span>
                    </p>

                    <p><strong>Supporting Evidence:</strong></p>
                    <ul>
                        {hypothesis.supporting_evidence.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>

                    <p><strong>Contradicting Evidence:</strong></p>
                    <ul>
                        {hypothesis.contradicting_evidence.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>

                    <p>
                        <strong>Recommended Test:</strong> {hypothesis.recommended_test}
                    </p>
                </div>
                </SectionCard>
            ))}
            </SectionCard>

            <SectionCard title="Evidence Table">
                <table className="analysis-table">
                    <thead>
                        <tr>
                            <th>Evidence</th>
                            <th>Type</th>
                            <th>Supports</th>
                            <th>Contradicts</th>
                            <th>Reliability</th>
                        </tr>
                    </thead>

                    <tbody>
                        {result.evidence_table.map((item, index) => (
                            <tr key={index}>
                                <td>{item.evidence}</td>

                                <td>{item.type}</td>

                                <td>
                                    {item.supports.length > 0
                                        ? item.supports.join(", ")
                                        : "-"}
                                </td>

                                <td>
                                    {item.contradicts.length > 0
                                        ? item.contradicts.join(", ")
                                        : "-"}
                                </td>

                                <td>{item.reliability}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </SectionCard>

            <SectionCard title="Confidence Ranking">
                <ol>
                    {result.confidence_ranking.map((item, index) => (
                        <li key={index}>
                            <strong>{item.hypothesis}</strong> ({item.confidence})
                            <br />
                            {item.reason}
                        </li>
                    ))}
                </ol>
            </SectionCard>

            <SectionCard title="Bias & Fallacy Detector">
                {result.bias_and_fallacy_detector.map((item, index) => (
                    <SectionCard key={index} title={item.name}>
                        <p><strong>Type:</strong> {item.type}</p>

                        <p><strong>Description:</strong> {item.description}</p>

                        <p><strong>Impact:</strong> {item.impact}</p>

                        <p><strong>Mitigation:</strong> {item.mitigation}</p>
                    </SectionCard>
                ))}
            </SectionCard>

            <SectionCard title="Risks">
                <ul>
                    {result.risks.map((risk, index) => (
                        <li key={index}>{risk}</li>
                    ))}
                </ul>
            </SectionCard>

            <SectionCard title="Recommended Actions">
                <ul>
                    {result.recommended_actions.map((action, index) => (
                        <li key={index}>{action}</li>
                    ))}
                </ul>
            </SectionCard>

            {result && (
                <button
                    className="export-button"
                    onClick={exportMarkdown}
                >
                    Export Markdown
                </button>
            )}


        </div>
    );
}

export default AnalysisResult;