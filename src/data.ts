import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "mis-automation",
    title: "MIS Automation — Process Re-engineering",
    subtitle: "Process & Operations Optimization",
    metric: "30–40% Manual Reporting Cut",
    description: "Mapped the as-is workflow through stakeholder interviews across 3 business units, found 6 handoff gaps, then designed and rolled out a re-engineered to-be process with a BRD and change management SOP.",
    outcome: "30–40% reduction in manual reporting effort, adopted organization-wide within 60 days.",
    tools: ["BPMN 2.0", "Excel", "Power Query", "SQL", "Power BI"]
  },
  {
    id: "escalation-reduction",
    title: "Escalation Reduction — RCA & A/B Analysis",
    subtitle: "Problem Framing & Root Cause Analysis",
    metric: "18% Repeat Escalation Drop",
    description: "Framed the problem with ops leads, wrote segmented SQL cohort queries across 3 process streams, designed a 4-variant A/B test, and presented findings via a Power BI drill-through report.",
    outcome: "18% drop in repeat client escalations in one quarter.",
    tools: ["SQL", "JIRA", "Excel", "Power BI"]
  },
  {
    id: "multi-region-sales-dashboard",
    title: "Multi-Region Sales Dashboard — Full BA Lifecycle",
    subtitle: "End-to-End Business Intelligence",
    metric: "High Review Adoption Rate",
    description: "Ran stakeholder interviews to define 8 KPIs, authored the BRD and data dictionary, built a SQL aggregation layer (joins, CTEs), and delivered a star-schema Power BI dashboard with DAX time-intelligence (MTD, QTD, YoY).",
    outcome: "Adopted for use in quarterly planning reviews.",
    tools: ["BRD", "SQL", "Power BI/DAX", "Excel"]
  }
];

export const skills: string[] = [
  "SQL (Advanced)",
  "Power BI/DAX",
  "Requirements Gathering (BRD/FRD)",
  "Agile/Scrum",
  "BPMN Process Mapping",
  "A/B Testing",
  "Root Cause Analysis",
  "Stakeholder Management"
];
