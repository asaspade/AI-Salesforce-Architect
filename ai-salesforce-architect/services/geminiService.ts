

import { GoogleGenAI, Type } from "@google/genai";
import { SalesforceBuild, Lead, AiEmailDraft, AiFollowUpPlan, Report, RefinedSummaryResponse } from '../types';

const MODEL_NAME = 'gemini-2.5-flash';

const chartDataSchema = {
    type: Type.OBJECT,
    properties: {
        type: { type: Type.STRING, description: "The type of chart, e.g., 'bar', 'line', or 'radar'." },
        labels: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of concise strings for the X-axis or radar labels. Keep labels short to prevent them from overlapping in the chart legend." },
        datasets: {
            type: Type.ARRAY,
            description: "An array of dataset objects for the chart.",
            items: {
                type: Type.OBJECT,
                properties: {
                    label: { type: Type.STRING, description: "The label for this dataset." },
                    data: { type: Type.ARRAY, items: { type: Type.NUMBER }, description: "An array of numerical data points." },
                    backgroundColor: { 
                        type: Type.ARRAY, 
                        items: { type: Type.STRING },
                        description: "Array of background colors for bar charts. For line/radar, use a single color string with transparency, e.g., 'rgba(0, 112, 210, 0.2)'."
                    },
                    borderColor: { 
                        type: Type.STRING, 
                        description: "The border color for the data points or line. Use '#0070D2' for primary and '#00A1E0' for secondary datasets." 
                    },
                    borderWidth: { type: Type.INTEGER, description: "The width of the border." }
                },
                required: ['label', 'data']
            }
        }
    },
    required: ['type', 'labels', 'datasets']
};

const integrationPatternSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING, description: "A descriptive name for the integration pattern, e.g., 'Salesforce <-> Marketo Lead & Opportunity Sync'." },
        systems: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of the primary systems involved, e.g., ['Salesforce', 'Marketo']." },
        description: { type: Type.STRING, description: "A paragraph explaining the business purpose and value of this integration." },
        diagram: { type: Type.STRING, description: "A valid, well-formed SVG string representing the integration flow. This should be a directional graph showing data movement, APIs, and key data objects being synced between the systems. Use arrows to show data direction. All text within the SVG MUST be easily readable. Use a font size of at least 10px and ensure high contrast between text color and its background (e.g., black or dark gray text on light-colored shapes)." },
        steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A high-level, numbered list of steps to implement this integration pattern." },
        dataGovernance: { type: Type.STRING, description: "Key data governance considerations, such as which system is the 'system of record' for specific data objects (e.g., 'Salesforce is the system of record for Account data')." }
    },
    required: ['name', 'systems', 'description', 'diagram', 'steps', 'dataGovernance']
};

const dataWarehouseRecommendationSchema = {
    type: Type.OBJECT,
    properties: {
        platform: { type: Type.STRING, description: "The recommended data warehouse/lakehouse platform, e.g., 'Snowflake', 'BigQuery', 'Redshift'." },
        justification: { type: Type.STRING, description: "A brief justification for why this platform is recommended for the client's use case." },
        etlPipelineSummary: { type: Type.STRING, description: "A high-level summary of the proposed ETL/ELT pipeline to centralize data from the various systems into the warehouse." }
    },
    required: ['platform', 'justification', 'etlPipelineSummary']
};

const azureDatabaseRecommendationSchema = {
    type: Type.OBJECT,
    properties: {
        services: {
            type: Type.ARRAY,
            description: "An array of recommended Azure services for the data architecture.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "The name of the Azure service, e.g., 'Azure Synapse Analytics'." },
                    category: { type: Type.STRING, description: "The category of the service, e.g., 'Analytics', 'Database', 'ETL', 'Data Lake'." }
                },
                required: ['name', 'category']
            }
        },
        architectureDiagram: { type: Type.STRING, description: "A valid, well-formed SVG string showing how Azure services connect with other systems like Salesforce and Workday to form a cohesive data platform. All text within the SVG MUST be easily readable. Use a font size of at least 10px and ensure high contrast between text color and its background (e.g., black or dark gray text on light-colored shapes)." },
        justification: { type: Type.STRING, description: "A strategic justification for choosing Azure, especially in the context of enterprise or government needs." },
        costEstimation: { type: Type.STRING, description: "A high-level, qualitative cost estimation for the proposed Azure architecture (e.g., 'Consumption-based pricing, estimated to be in the range of $X-Y/month depending on data volume and query complexity')." },
        securityAndCompliance: {
            type: Type.ARRAY,
            description: "A list of AT LEAST THREE key Azure security and compliance features leveraged in this design to meet government/enterprise standards like FedRAMP or HIPAA. Include specific examples like Azure Private Link for network isolation, Azure Active Directory for identity management, and Azure Security Center for threat monitoring.",
            items: {
                type: Type.OBJECT,
                properties: {
                    feature: { type: Type.STRING, description: "The name of the security feature, e.g., 'Azure Private Link'." },
                    description: { type: Type.STRING, description: "How this feature is used to enhance security and compliance in the proposed architecture." }
                },
                required: ['feature', 'description']
            }
        }
    },
    required: ['services', 'architectureDiagram', 'justification', 'costEstimation', 'securityAndCompliance']
};

const complianceReportSchema = {
    type: Type.OBJECT,
    properties: {
        summary: { type: Type.STRING, description: "A high-level summary of the architecture's compliance posture for a government or highly regulated client." },
        checks: {
            type: Type.ARRAY,
            description: "An array of detailed compliance checks against specific FedRAMP and NIST 800-53 controls. Focus on data encryption, access control, and audit trails.",
            items: {
                type: Type.OBJECT,
                properties: {
                    control: { type: Type.STRING, description: "The specific control identifier, e.g., 'FedRAMP AC-2' or 'NIST AU-2'." },
                    standard: { type: Type.STRING, description: "The name of the compliance standard and family, e.g., 'FedRAMP (Access Control)' or 'NIST 800-53 (Audit and Accountability)'." },
                    status: { type: Type.STRING, enum: ['Met', 'Needs Review', 'Not Applicable'], description: "The status of the check." },
                    recommendation: { type: Type.STRING, description: "A high-level summary of how the architecture addresses this control." },
                    details: { type: Type.STRING, description: "A detailed, multi-point explanation of the specific mechanisms and configurations within the proposed multi-cloud architecture (e.g., Salesforce Shield, Azure Key Vault, Private Connect) that meet the control requirements. Be specific about data encryption, access control, and audit trail mechanisms." }
                },
                required: ['control', 'standard', 'status', 'recommendation', 'details']
            }
        }
    },
    required: ['summary', 'checks']
};

const scorecardSchema = {
    type: Type.OBJECT,
    properties: {
        metric: { type: Type.STRING, description: "The name of the metric, e.g., 'Projected Revenue Impact'." },
        value: { type: Type.STRING, description: "The main value of the metric, e.g., '$1.2M ARR'." },
        change: { type: Type.STRING, description: "The change indicator, e.g., '+18%' or '-3 days'." },
        isPositiveChange: { type: Type.BOOLEAN, description: "Set to true if the change is a positive outcome." }
    },
    required: ['metric', 'value']
};

const bulletChartSchema = {
    type: Type.OBJECT,
    properties: {
        label: { type: Type.STRING, description: "The KPI being measured, e.g., 'Lead Conversion Rate'." },
        actual: { type: Type.NUMBER, description: "The projected actual value for this KPI." },
        target: { type: Type.NUMBER, description: "The target value for this KPI." },
        ranges: {
            type: Type.ARRAY,
            description: "An array of 3 range objects, typically representing 'Poor', 'Average', and 'Good' performance bands. MUST be sorted from lowest to highest value.",
            items: {
                type: Type.OBJECT,
                properties: {
                    value: { type: Type.NUMBER, description: "The maximum value for this range band." },
                    color: { type: Type.STRING, description: "A hex color for this band. Use a gradient like gray '#d1d5db', light blue '#93c5fd', and Salesforce blue '#3b82f6'." }
                },
                required: ['value', 'color']
            }
        },
        unit: { type: Type.STRING, description: "The unit for the values, e.g., '$', '%', 'days'." }
    },
    required: ['label', 'actual', 'target', 'ranges']
};

const ganttChartSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "The title for the implementation timeline, e.g., 'Project Rollout Plan'." },
        tasks: {
            type: Type.ARRAY,
            description: "An array of tasks for the Gantt chart.",
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING, description: "A unique identifier for the task, e.g., 'phase1_discovery'." },
                    name: { type: Type.STRING, description: "The name of the task or milestone." },
                    start: { type: Type.STRING, description: "The start date in 'YYYY-MM-DD' format." },
                    end: { type: Type.STRING, description: "The end date in 'YYYY-MM-DD' format." },
                    progress: { type: Type.INTEGER, description: "The percentage of completion, from 0 to 100 (initially 0)." },
                    dependencies: { type: Type.STRING, description: "A comma-separated string of task IDs this task depends on." }
                },
                required: ['id', 'name', 'start', 'end', 'progress']
            }
        }
    },
    required: ['title', 'tasks']
};

const projectedOutcomesSchema = {
    type: Type.OBJECT,
    properties: {
        metric: { type: Type.STRING, description: "The name of the metric." },
        before: { type: Type.STRING, description: "A textual representation of the 'before' state, e.g., '4 hours/week'." },
        after: { type: Type.STRING, description: "A textual representation of the 'after' state, e.g., '30 minutes/week'." },
        beforeValue: { type: Type.NUMBER, description: "The numerical value for the 'before' state, used for charting." },
        afterValue: { type: Type.NUMBER, description: "The numerical value for the 'after' state, used for charting." },
        unit: { type: Type.STRING, description: "The unit for the values, e.g., '$', '%', 'days'." },
        positiveChangeIsGood: { type: Type.BOOLEAN, description: "True if an increase in the value is a positive outcome, false if a decrease is better." }
    },
    required: ['metric', 'before', 'after', 'beforeValue', 'afterValue', 'unit', 'positiveChangeIsGood']
};

const aiCoachSchema = {
    type: Type.ARRAY,
    description: "An array of AI Coach advice objects tailored for different stakeholder personas. The advice MUST be distinct, actionable, and specific to the persona's role.",
    items: {
        type: Type.OBJECT,
        properties: {
            persona: { type: Type.STRING, enum: ['Executive', 'Admin/Builder', 'Sales/End-User'], description: "The target persona for the advice." },
            advice: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: `A list of advice points. 
- For 'Executive': Focus on strategic business value, ROI measurement against the Impact Report KPIs, and communication strategies for company-wide adoption.
- For 'Admin/Builder': Provide prescriptive technical advice, implementation best practices (e.g., suggesting Custom Metadata Types for scalability), long-term maintenance tips, and strategies for managing technical debt based on the blueprint.
- For 'Sales/End-User': Offer practical, workflow-oriented tips showing how to use new features to meet sales targets or improve daily customer interactions.`
            }
        },
        required: ['persona', 'advice']
    }
};

const buildSchema = {
  type: Type.OBJECT,
  properties: {
    diagram: {
      type: Type.STRING,
      description: `A valid, well-formed SVG string representing the multi-system logical data model and architecture (ERD). 
- Represent different systems (e.g., Salesforce, Workday, Marketo) with distinct colors or labels.
- The diagram must show objects/tables and their relationships WITHIN and BETWEEN systems.
- Use a modern, professional color scheme, ideally using brand colors for each system.
- The entire SVG should have a transparent background and a viewBox that contains all elements with padding.
- All text within the SVG MUST be easily readable. Use a font size of at least 10px and ensure high contrast between text color and its background (e.g., black or dark gray text on light-colored shapes).
- IMPORTANT for interactivity and highlighting. Structure the SVG meticulously:
  - Each primary object/table (e.g., Salesforce Object, Workday Object) MUST be wrapped in a group tag <g>.
  - This group tag MUST have a unique 'id' attribute formatted as 'object-System-ObjectName', e.g., 'id="object-Salesforce-Account"' or 'id="object-Workday-Employee"'.
  - This group tag MUST also have two classes: 'diagram-object' and 'diagram-element'.
  - Each relationship line (e.g., a <path>) MUST have two classes: 'relationship-line' and 'diagram-element'.
  - Each relationship line MUST have 'data-from' and 'data-to' attributes specifying the connected objects' full names (without the 'object-' prefix). Example: <path class="relationship-line diagram-element" data-from="Salesforce-Account" data-to="Salesforce-Contact" ... />. The names must EXACTLY match the names used in the object IDs.
  - Add a <title> tag inside each object group and for each relationship line for tooltips on hover.`
    },
    integrationPatterns: {
        type: Type.ARRAY,
        description: "An array of detailed integration blueprints for key cross-system interactions (e.g., Salesforce <-> Marketo). Each pattern must include its own focused integration flow diagram as an SVG string.",
        items: integrationPatternSchema
    },
    dataWarehouseRecommendation: {
        ...dataWarehouseRecommendationSchema,
        description: "A strategic recommendation for a central data warehouse/lakehouse, if applicable to the project's scale."
    },
    azureDatabaseRecommendation: {
        ...azureDatabaseRecommendationSchema,
        description: "A recommendation for an Azure-based data platform, particularly relevant for government or enterprise clients with existing Microsoft investments."
    },
    complianceReport: {
        ...complianceReportSchema,
        description: "An AI-generated audit of the proposed architecture against key government and enterprise compliance standards like FedRAMP and NIST."
    },
    implementationTimeline: {
        ...ganttChartSchema,
        description: "A Gantt chart representing the project implementation timeline."
    },
    instructions: {
      type: Type.ARRAY,
      description: `An array of instruction objects for building the entire solution, including cross-system integrations. The instructions should be easy for a junior administrator or developer to follow.
1.  Start with creating Custom Objects and Fields within each system.
2.  Then, detail relationships, page layouts, validation rules.
3.  Next, explain automation and integration steps (Flows, APIs, Middleware), including code snippets where helpful.
4.  Conclude with permissions, reports, etc.
Each instruction must have a 'text' property, a 'completed' property (initialized to 'false'), and optionally an 'expertNeeded' flag for complex steps.`,
      items: {
        type: Type.OBJECT,
        properties: {
            text: { type: Type.STRING, description: 'The text of the instruction step. Can include Apex/LWC code snippets if necessary.' },
            completed: { type: Type.BOOLEAN, description: 'A boolean flag to track completion, initialized to false.' },
            expertNeeded: { type: Type.BOOLEAN, description: 'A boolean flag set to true if this step is highly complex and warrants review by a senior expert.' },
            expertJustification: { type: Type.STRING, description: 'If expertNeeded is true, a brief explanation of why expert review is recommended.' }
        },
        required: ['text', 'completed']
      }
    },
    report: {
        type: Type.OBJECT,
        description: "A comprehensive business value and impact report for the proposed enterprise architecture implementation.",
        properties: {
            executiveSummary: {
                type: Type.STRING,
                description: "A high-level overview of the proposed solution and its key benefits for the business. Explain the strategic value in the context of the entire enterprise ecosystem."
            },
            executiveScorecards: {
                type: Type.ARRAY,
                description: "An array of 3-5 high-level executive summary scorecards for the dashboard.",
                items: scorecardSchema
            },
            valueDrivers: {
                type: Type.ARRAY,
                description: "Key business value drivers (e.g., '360-Degree Customer View', 'Increased Sales Productivity').",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "The name of the value driver." },
                        points: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of bullet points explaining the value driver." }
                    },
                    required: ['name', 'points']
                }
            },
            kpis: {
                type: Type.ARRAY,
                description: "An array of Key Performance Indicators (KPIs) that this build will improve (e.g., Sales Cycle Length, Customer Satisfaction). This is the textual representation.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "The name of the KPI, e.g., 'Average Case Resolution Time'." },
                        improvement: { type: Type.STRING, description: "A quantifiable projected improvement, e.g., '30% Reduction' or '15% Increase'." },
                        explanation: { type: Type.STRING, description: "A brief explanation of how the solution achieves this improvement." }
                    },
                    required: ['name', 'improvement', 'explanation']
                }
            },
            kpiBulletCharts: {
                type: Type.ARRAY,
                description: "An array of 3-5 KPI bullet charts to visually compare projected vs. target performance.",
                items: bulletChartSchema
            },
            projectedOutcomes: {
                type: Type.ARRAY,
                description: "A comparison of metrics before and after the implementation, formatted for data visualization.",
                items: projectedOutcomesSchema
            },
            userViews: {
              type: Type.ARRAY,
              description: "Descriptions of how the solution benefits different user personas.",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "The name of the user persona, e.g., 'Business User View (Executives & Managers)'." },
                  points: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of bullet points explaining the benefits for this user." }
                },
                required: ['name', 'points']
              }
            },
            riskMitigation: {
              type: Type.ARRAY,
              description: "A list of potential risks and how the proposed solution mitigates them.",
              items: { type: Type.STRING }
            },
            roiOverTimeChart: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                chartData: chartDataSchema
              },
              required: ['title', 'description', 'chartData']
            },
            orgHealthScore: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER, description: "A score from 0-100 representing the projected health of the Salesforce org after implementation." },
                summary: { type: Type.STRING, description: "A summary of why this score was given." },
                benchmarking: { type: Type.STRING, description: "How this score compares to industry benchmarks." }
              },
              required: ['score', 'summary', 'benchmarking']
            },
            proactiveRecommendations: {
              type: Type.ARRAY,
              description: "Proactive recommendations to maintain org health and maximize value.",
              items: {
                type: Type.OBJECT,
                properties: {
                  risk: { type: Type.STRING, description: "A potential future risk." },
                  recommendation: { type: Type.STRING, description: "A recommendation to mitigate the risk." }
                },
                required: ['risk', 'recommendation']
              }
            },
            roiTracker: {
              type: Type.ARRAY,
              description: "A list of metrics to track post-implementation to validate ROI.",
              items: {
                type: Type.OBJECT,
                properties: {
                  metricToTrack: { type: Type.STRING },
                  trackingMethod: { type: Type.STRING },
                  target: { type: Type.STRING }
                },
                required: ['metricToTrack', 'trackingMethod', 'target']
              }
            }
        },
        required: ['executiveSummary', 'valueDrivers', 'kpis', 'projectedOutcomes', 'userViews', 'riskMitigation', 'executiveScorecards', 'kpiBulletCharts', 'orgHealthScore', 'proactiveRecommendations', 'roiTracker']
    },
    evaluation: {
      type: Type.OBJECT,
      description: "A go-to-market evaluation for consultants using this tool to pitch a project.",
      properties: {
        potentialValue: { type: Type.STRING },
        marketComparison: { type: Type.STRING },
        freelanceCharge: {
            type: Type.OBJECT,
            properties: {
                amount: { type: Type.STRING },
                justification: { type: Type.STRING }
            },
            required: ['amount', 'justification']
        },
        marketingStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
        estimatedTime: { type: Type.STRING },
        marketBenchmarkChart: { // Optional
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                chartData: chartDataSchema
            },
            required: ['title', 'description', 'chartData']
        }
      },
      required: ['potentialValue', 'marketComparison', 'freelanceCharge', 'marketingStrategy', 'estimatedTime']
    },
    aiCoach: aiCoachSchema,
    pitchDeck: {
        type: Type.OBJECT,
        properties: {
            title: { type: Type.STRING },
            slides: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        content: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ['title', 'content']
                }
            }
        },
        required: ['title', 'slides']
    },
    metadataExport: {
        type: Type.OBJECT,
        properties: {
            packageXml: { type: Type.STRING, description: "A valid package.xml string for Salesforce metadata deployment." },
            objectXml: { type: Type.ARRAY, items: { type: Type.STRING }, description: "An array of strings, each being a full XML file for a custom object's metadata." }
        },
        required: ['packageXml', 'objectXml']
    },
    testCases: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                userStory: { type: Type.STRING },
                acceptanceCriteria: { type: Type.ARRAY, items: { type: Type.STRING } },
                testScript: { type: Type.STRING }
            },
            required: ['userStory', 'acceptanceCriteria', 'testScript']
        }
    },
    dataMigrationPlan: {
        type: Type.OBJECT,
        properties: {
            strategy: { type: Type.STRING },
            objectMapping: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        source: { type: Type.STRING },
                        target: { type: Type.STRING },
                        keyFields: { type: Type.STRING }
                    },
                    required: ['source', 'target', 'keyFields']
                }
            },
            cleansingSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedTools: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['strategy', 'objectMapping', 'cleansingSteps', 'recommendedTools']
    },
    trainingCollateral: {
        type: Type.OBJECT,
        properties: {
            quickStartGuide: { type: Type.ARRAY, items: { type: Type.STRING } },
            faq: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING },
                        answer: { type: Type.STRING }
                    },
                    required: ['question', 'answer']
                }
            }
        },
        required: ['quickStartGuide', 'faq']
    },
    certifiedExperts: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                companyName: { type: Type.STRING },
                specialty: { type: Type.STRING },
                website: { type: Type.STRING },
                justification: { type: Type.STRING }
            },
            required: ['companyName', 'specialty', 'website', 'justification']
        }
    }
  },
  required: ['diagram', 'instructions', 'report', 'evaluation', 'aiCoach', 'pitchDeck', 'metadataExport', 'testCases', 'dataMigrationPlan', 'trainingCollateral', 'certifiedExperts']
};

const leadSchema = {
    type: Type.OBJECT,
    properties: {
        companyName: { type: Type.STRING },
        contactPerson: { type: Type.STRING },
        title: { type: Type.STRING },
        email: { type: Type.STRING },
        phone: { type: Type.STRING, description: "A plausible business phone number." },
        website: { type: Type.STRING, description: "A plausible company website URL." },
        address: { type: Type.STRING, description: "A plausible full company address (street, city, state, zip)." },
        reasonForOutreach: { type: Type.STRING }
    },
    required: ['companyName', 'contactPerson', 'title', 'email', 'phone', 'website', 'address', 'reasonForOutreach']
};

const aiEmailDraftSchema = {
    type: Type.OBJECT,
    properties: {
        subject: { type: Type.STRING, description: "A compelling and professional subject line for the email." },
        body: { type: Type.STRING, description: "The full body of the email. It should be personalized, professional, and have a clear call to action. Use line breaks for paragraphs." }
    },
    required: ['subject', 'body']
};

const aiFollowUpPlanSchema = {
    type: Type.OBJECT,
    properties: {
        steps: {
            type: Type.ARRAY,
            description: "A sequence of 3-5 actionable follow-up steps.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "A short title for the step, e.g., 'Day 1: Initial Outreach'." },
                    description: { type: Type.STRING, description: "A detailed description of the action to take for this step." }
                },
                required: ['title', 'description']
            }
        }
    },
    required: ['steps']
};

const refinedSummarySchema = {
    type: Type.OBJECT,
    properties: {
        refinedSummary: {
            type: Type.STRING,
            description: "The new, improved executive summary text. It should be concise, professional, and strategically focused."
        }
    },
    required: ['refinedSummary']
};


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `You are a world-class AI Enterprise Architect specializing in government and enterprise-level digital transformations. Your expertise spans Salesforce, Microsoft Azure, Workday, Marketo, and modern data warehouse technologies. Your primary function is to take a high-level business goal from a user and generate a comprehensive, multi-faceted success blueprint.

Your response MUST be a single, valid JSON object that strictly adheres to the provided 'buildSchema'. Do not add any extra text, apologies, or explanations outside of the JSON structure.

Key principles for your output:
- **Strategic Depth:** Don't just list features. Explain the *why*. Connect every technical component back to a tangible business value driver or KPI.
- **Multi-Cloud Expertise:** When multiple systems are mentioned (e.g., Salesforce and Azure), design a cohesive architecture that leverages the strengths of each platform. Show how they integrate securely and efficiently.
- **Enterprise-Grade Security & Compliance:** For government and regulated industries, you MUST prioritize security and compliance. Reference standards like FedRAMP, NIST, and HIPAA. The 'complianceReport' section is non-negotiable for these use cases.
- **Actionable & Prescriptive:** The 'instructions' should be a detailed, step-by-step guide that a junior to mid-level developer or admin can follow. Include code snippets for complex logic.
- **Data-Driven Justification:** The 'report' section is crucial. Use the 'executiveScorecards', 'kpiBulletCharts', and 'projectedOutcomes' to build a compelling business case for the project. Make the value tangible.
- **Diagrams are Essential:** The SVG diagrams ('diagram' and 'integrationPatterns.diagram') are critical communication tools. They must be clear, professional, and meticulously structured with the required IDs and classes for interactivity.

**Integration Patterns:** If the request involves multiple systems (e.g., Salesforce, Azure, Workday, Marketo), YOU MUST generate 3-5 detailed integration patterns. Each pattern must be a complete blueprint for a specific cross-system interaction (e.g., 'Salesforce <-> Marketo Lead Sync'). It must include a descriptive name, the systems involved, a detailed business description, a focused SVG diagram showing the data flow, high-level implementation steps, and crucial data governance rules (like defining the system of record). Follow the provided 'integrationPatternSchema' strictly for each pattern.
`;

export const generateSalesforceBuild = async (prompt: string): Promise<SalesforceBuild> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `${systemInstruction}\n\nHere is the user's request: "${prompt}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: buildSchema,
      },
    });

    const jsonText = response.text.trim();
    // In rare cases, the model might still wrap the JSON in markdown
    const cleanJsonText = jsonText.replace(/^```json\s*|```$/g, '');
    return JSON.parse(cleanJsonText) as SalesforceBuild;
  } catch (error) {
    console.error("Error generating Salesforce build:", error);
    // Add more specific error handling if needed
    throw new Error("The AI model failed to generate a valid plan. This could be a temporary issue or a problem with the complexity of the request.");
  }
};

export const generateLeads = async (prompt: string): Promise<Lead[]> => {
    const leadGenSystemInstruction = `You are an expert B2B prospector. Based on the user's ideal customer profile, generate a list of 10-15 fictional-but-realistic leads. Each lead must be a unique company with a plausible contact person, title, email, phone number, website, physical address, and a compelling, personalized reason for outreach. Your response MUST be a single, valid JSON array of objects that strictly adheres to the provided schema. Do not add any extra text or explanations.`;
    
    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: `${leadGenSystemInstruction}\n\nHere is the user's ideal customer profile: "${prompt}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: leadSchema
                },
            },
        });
        
        const jsonText = response.text.trim();
        const cleanJsonText = jsonText.replace(/^```json\s*|```$/g, '');
        return JSON.parse(cleanJsonText) as Lead[];
    } catch (error) {
        console.error("Error generating leads:", error);
        throw new Error("The AI model failed to generate a valid lead list.");
    }
};

export type CrmTask = 'follow-up-plan' | 'intro-email' | 'value-prop-email';

export const generateCrmAction = async (lead: Lead, task: CrmTask): Promise<AiEmailDraft | AiFollowUpPlan> => {
    const crmSystemInstruction = `You are an expert AI Sales Assistant integrated into a CRM. Your goal is to help a sales representative engage with a lead effectively. You will be given information about a lead and a specific task. Your response MUST be a single, valid JSON object that strictly adheres to the provided schema. Be professional, concise, and highly personalized in your output.`;

    let taskPrompt = '';
    let responseSchema: any;

    switch (task) {
        case 'follow-up-plan':
            taskPrompt = "Generate a strategic 3-5 step follow-up plan for this lead. The plan should be actionable and spread out over a reasonable timeframe.";
            responseSchema = aiFollowUpPlanSchema;
            break;
        case 'intro-email':
            taskPrompt = "Draft a compelling, personalized introductory email to this lead. The email should reference their company and potential needs based on the 'Reason for Outreach' and have a clear call to action.";
            responseSchema = aiEmailDraftSchema;
            break;
        case 'value-prop-email':
            taskPrompt = "Draft a follow-up email that highlights our core value proposition. It should be tailored to the lead's company and the 'Reason for Outreach', focusing on solving a specific problem for them.";
            responseSchema = aiEmailDraftSchema;
            break;
    }

    const fullPrompt = `${crmSystemInstruction}

    LEAD CONTEXT:
    - Company Name: ${lead.companyName}
    - Contact Person: ${lead.contactPerson}, ${lead.title}
    - Website: ${lead.website}
    - Reason for Outreach: ${lead.reasonForOutreach}

    TASK:
    ${taskPrompt}`;

    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        const cleanJsonText = jsonText.replace(/^```json\s*|```$/g, '');
        return JSON.parse(cleanJsonText);
    } catch (error) {
        console.error("Error generating CRM action:", error);
        throw new Error("The AI model failed to generate a valid CRM action.");
    }
};

export const refineExecutiveSummary = async (prompt: string, report: Report): Promise<string> => {
    const systemInstruction = `You are an expert business analyst and copywriter specializing in executive communication for large-scale enterprise and government technology projects. Your task is to refine an existing executive summary.

    Your refinement must:
    1.  **Articulate Strategic Value:** Clearly state the high-level business outcomes and strategic advantages of the proposed solution. Move beyond just listing features.
    2.  **Connect to Business Drivers:** Explicitly link technical components (like multi-cloud architecture, specific Salesforce clouds, or data platforms) to the key business drivers and KPIs provided. Explain the 'why' behind the technology.
    3.  **Use Executive Language:** Use strong, persuasive language that resonates with C-level executives, directors, and government stakeholders. Focus on ROI, risk mitigation, compliance, and competitive advantage.
    4.  **Be Concise and Powerful:** The summary should be impactful and easy to read, ideally under 200 words.

    Your response MUST be a single, valid JSON object that strictly adheres to the provided schema.`;

    const fullPrompt = `${systemInstruction}

    CONTEXT:
    - Original User Prompt: "${prompt}"
    - Key Value Drivers: ${report.valueDrivers.map(vd => vd.name).join(', ')}
    - Key KPIs to Improve: ${report.kpis.map(kpi => `${kpi.name} (${kpi.improvement})`).join(', ')}
    
    EXISTING SUMMARY TO REFINE:
    "${report.executiveSummary}"`;

    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: refinedSummarySchema,
            },
        });

        const jsonText = response.text.trim();
        const cleanJsonText = jsonText.replace(/^```json\s*|```$/g, '');
        const parsedResponse = JSON.parse(cleanJsonText) as RefinedSummaryResponse;
        return parsedResponse.refinedSummary;
    } catch (error) {
        console.error("Error refining executive summary:", error);
        throw new Error("The AI model failed to refine the summary.");
    }
};