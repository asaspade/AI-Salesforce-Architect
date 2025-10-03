import React, { useEffect } from 'react';
import { SalesforceBuild } from '../types';
import { CheckCircleIcon, CodeBracketIcon, DatabaseIcon, ShieldCheckIcon, UsersIcon, WrenchScrewdriverIcon } from './icons';
import { InteractiveChart } from './InteractiveChart';
import { ProjectedOutcomeChart } from './ProjectedOutcomeChart';
import { ExecutiveScorecard, ImplementationGanttChart } from './TableauDashboards';

interface PrintableBlueprintProps {
  buildResult: SalesforceBuild;
  prompt: string;
  onRendered: () => void;
}

// Helper to render SVGs safely for html2canvas by converting them to base64 data URLs
const SvgImage: React.FC<{ svgString: string; title: string }> = ({ svgString, title }) => {
  if (!svgString) return <p className="text-center py-8 text-slate-500">No diagram available for {title}.</p>;
  try {
    // This encoding method is more robust for various characters in SVG
    const dataUrl = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svgString)))}`;
    return <img src={dataUrl} alt={title} className="w-full h-auto max-w-full rounded-lg border border-slate-200 bg-slate-50 p-2 object-contain" />;
  } catch (e) {
    console.error("Error encoding SVG:", e);
    return <p className="text-center py-8 text-red-500">Error rendering diagram: {title}</p>;
  }
};

export const PrintableBlueprint: React.FC<PrintableBlueprintProps> = ({ buildResult, prompt, onRendered }) => {
  // Signal that rendering is likely complete. A small delay allows images and charts to paint.
  useEffect(() => {
    const timer = setTimeout(() => {
      onRendered();
    }, 1500); // Increased delay to allow complex charts to render
    return () => clearTimeout(timer);
  }, [onRendered]);

  const {
    report,
    diagram,
    integrationPatterns,
    azureDatabaseRecommendation,
    implementationTimeline,
    complianceReport,
    instructions,
    metadataExport,
    dataMigrationPlan,
    testCases,
    aiCoach,
    pitchDeck,
    trainingCollateral,
    evaluation,
    certifiedExperts,
  } = buildResult;

  // Common styling for print layout
  const sectionTitleStyle = "text-2xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-salesforce-blue";
  const subSectionTitleStyle = "text-xl font-bold text-slate-800 mb-4";
  const cardStyle = "p-4 bg-white border border-slate-200 rounded-lg overflow-hidden";
  const pageBreakStyle = { pageBreakBefore: 'always' as const, paddingTop: '2rem' };

  return (
    <div id="printable-content" className="p-8 bg-white font-sans text-slate-800 space-y-8 overflow-hidden">
      <header className="flex justify-between items-center border-b pb-4 mb-8">
        <div>
            <h1 className="text-4xl font-extrabold text-salesforce-blue">Enterprise Architecture Blueprint</h1>
            <p className="mt-2 text-xl text-slate-600">"{prompt}"</p>
            <p className="text-sm text-slate-400 mt-2">Generated on {new Date().toLocaleDateString()}</p>
        </div>
        <img src="https://carhostinggurus.com/wp-content/uploads/2025/09/6756-1.png" alt="Company Logo" className="h-24 w-auto" />
      </header>

      {/* --- 1. Impact Report --- */}
      <section>
        <h2 className={sectionTitleStyle}>1. Impact Report</h2>
        <div className={cardStyle}>
          <h3 className="text-xl font-bold text-slate-900">Executive Summary</h3>
          <p className="mt-2 text-slate-600 whitespace-pre-wrap">{report.executiveSummary}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6">
            {report.executiveScorecards.map((sc, i) => <ExecutiveScorecard key={i} scorecard={sc} />)}
        </div>
        {report.roiOverTimeChart && (
            <div className={`${cardStyle} mt-6`}>
                <h3 className="text-xl font-bold text-slate-900">{report.roiOverTimeChart.title}</h3>
                <p className="mt-1 text-slate-500 text-sm">{report.roiOverTimeChart.description}</p>
                <InteractiveChart chartData={report.roiOverTimeChart.chartData} />
            </div>
        )}
        <div className="grid grid-cols-2 gap-6 mt-6">
            <div className={cardStyle}>
                <h3 className="text-lg font-bold">Value Drivers</h3>
                <ul className="space-y-3 mt-3">{report.valueDrivers.map((vd, i) => <li key={i}><strong>{vd.name}:</strong> <ul className="list-disc list-inside text-sm">{vd.points.map((p, j) => <li key={j}>{p}</li>)}</ul></li>)}</ul>
            </div>
            <div className={cardStyle}>
                <h3 className="text-lg font-bold">KPI Improvements</h3>
                <ul className="space-y-3 mt-3">{report.kpis.map((kpi, i) => <li key={i}><CheckCircleIcon className="inline h-5 w-5 mr-2 text-green-500"/><strong>{kpi.name} ({kpi.improvement}):</strong> <span className="text-sm">{kpi.explanation}</span></li>)}</ul>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6">
            {report.projectedOutcomes.map((po, i) => <ProjectedOutcomeChart key={i} outcome={po} />)}
        </div>
      </section>

      {/* --- 2. System Architecture --- */}
      <section style={pageBreakStyle}>
          <h2 className={sectionTitleStyle}>2. System Architecture</h2>
          <div className={cardStyle}>
              <SvgImage svgString={diagram} title="Main Architecture Diagram" />
          </div>
      </section>

      {/* --- 3. Integrations & Data Platform --- */}
      {(integrationPatterns || azureDatabaseRecommendation) && (
        <section style={pageBreakStyle}>
            <h2 className={sectionTitleStyle}>3. Integrations & Data Platform</h2>
            {integrationPatterns && integrationPatterns.length > 0 && (
                <div className="mb-6">
                    <h3 className={subSectionTitleStyle}>Integration Blueprints</h3>
                    {integrationPatterns.map((p, i) => (
                        <div key={i} className={`${cardStyle} ${i > 0 ? 'mt-4' : ''}`}>
                            <h4 className="text-lg font-bold">{p.name}</h4>
                            <p className="text-sm mt-1">{p.description}</p>
                            <div className="mt-4"><SvgImage svgString={p.diagram} title={p.name} /></div>
                        </div>
                    ))}
                </div>
            )}
            {azureDatabaseRecommendation && (
                <div>
                    <h3 className={subSectionTitleStyle}>Azure Data Platform</h3>
                    <div className={cardStyle}>
                        <p><strong>Justification:</strong> {azureDatabaseRecommendation.justification}</p>
                        <ul className="my-2 text-sm">
                            {azureDatabaseRecommendation.services.map((s,i) => <li key={i}><DatabaseIcon className="inline h-4 w-4 mr-2"/><strong>{s.name}</strong> ({s.category})</li>)}
                        </ul>
                        <div className="mt-4"><SvgImage svgString={azureDatabaseRecommendation.architectureDiagram} title="Azure Architecture" /></div>
                    </div>
                </div>
            )}
        </section>
      )}

      {/* --- 4. Build Plan & Timeline --- */}
      <section style={pageBreakStyle}>
        <h2 className={sectionTitleStyle}>4. Build Plan & Timeline</h2>
        {implementationTimeline && (
            <div className="mb-6">
                <ImplementationGanttChart chartData={implementationTimeline} />
            </div>
        )}
        <div className={cardStyle}>
            <h3 className={subSectionTitleStyle}>Step-by-Step Instructions</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
                {instructions.map((inst, i) => <li key={i}>{inst.text} {inst.expertNeeded && <span className="font-bold text-yellow-600">(Expert Review Recommended)</span>}</li>)}
            </ol>
        </div>
      </section>
      
      {/* --- 5. Deployment, Data & Testing --- */}
       <section style={pageBreakStyle}>
        <h2 className={sectionTitleStyle}>5. Deployment, Data & Testing</h2>
         <div className="grid grid-cols-2 gap-6">
            <div className={cardStyle}>
                <h3 className={subSectionTitleStyle}>Data Migration Plan</h3>
                <p className="text-sm"><strong>Strategy:</strong> {dataMigrationPlan.strategy}</p>
                <p className="text-sm mt-2"><strong>Tools:</strong> {dataMigrationPlan.recommendedTools.join(', ')}</p>
            </div>
             <div className={cardStyle}>
                <h3 className={subSectionTitleStyle}>User Acceptance Testing</h3>
                <p className="text-sm">Includes {testCases.length} comprehensive test cases.</p>
            </div>
        </div>
        <div className={`${cardStyle} mt-6`}>
            <h3 className={subSectionTitleStyle}>Deployable Metadata</h3>
            <details open>
                <summary className="cursor-pointer font-semibold">package.xml</summary>
                <pre className="text-xs bg-slate-100 p-2 rounded mt-2 overflow-x-auto"><code className="whitespace-pre-wrap break-all">{metadataExport.packageXml}</code></pre>
            </details>
            {metadataExport.objectXml.map((xml, i) => (
                 <details key={i} className="mt-2">
                    <summary className="cursor-pointer font-semibold">Object {i+1}</summary>
                    <pre className="text-xs bg-slate-100 p-2 rounded mt-2 overflow-x-auto"><code className="whitespace-pre-wrap break-all">{xml}</code></pre>
                </details>
            ))}
        </div>
      </section>

      {/* --- 6. Compliance, Strategy & Go-to-Market --- */}
      <section style={pageBreakStyle}>
          <h2 className={sectionTitleStyle}>6. Strategy & Go-to-Market</h2>
          <div className="grid grid-cols-2 gap-6">
            {complianceReport && (
                <div className={cardStyle}>
                    <h3 className={subSectionTitleStyle}>Compliance Report</h3>
                    <p className="text-sm font-semibold">{complianceReport.summary}</p>
                    <ul className="text-xs mt-2 space-y-1">
                        {complianceReport.checks.map((c, i) => <li key={i}><ShieldCheckIcon className="inline h-4 w-4 mr-1 text-green-600"/>{c.control} ({c.standard}): {c.status}</li>)}
                    </ul>
                </div>
            )}
            <div className={cardStyle}>
                 <h3 className={subSectionTitleStyle}>AI Coach</h3>
                 {aiCoach.map((c, i) => (
                    <div key={i} className="mb-2">
                        <p className="font-semibold text-sm">{c.persona}</p>
                        <ul className="list-disc list-inside text-xs">{c.advice.map((a, j) => <li key={j}>{a}</li>)}</ul>
                    </div>
                 ))}
            </div>
            <div className={`${cardStyle} col-span-2`}>
                <h3 className={subSectionTitleStyle}>Go-to-Market Evaluation</h3>
                <p className="text-sm"><strong>Potential Value:</strong> {evaluation.potentialValue}</p>
                <p className="text-sm"><strong>Time to Market:</strong> {evaluation.estimatedTime}</p>
                <p className="text-sm"><strong>Consultant Fee:</strong> {evaluation.freelanceCharge.amount} - {evaluation.freelanceCharge.justification}</p>
            </div>
          </div>
      </section>

    </div>
  );
};
