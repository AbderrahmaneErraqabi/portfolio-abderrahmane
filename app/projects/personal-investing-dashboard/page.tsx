import type { Metadata } from "next"
import { Block, CaseStudy, Points, Spec, Steps, Video } from "@/components/project/case-study"

export const metadata: Metadata = {
  title: "RegulAI — Portfolio Intelligence | Abderrahmane Er-Raqabi",
  description: "A PolyFinances Datathon 2025 project that analyzes regulations, enriches them with market data, and turns them into portfolio insights.",
}

export default function Page() {
  return <CaseStudy
    slug="personal-investing-dashboard"
    context="PolyFinances Datathon 2025"
    title="RegulAI"
    lede="A tool that turns dense regulations into portfolio guidance. It summarizes a document, identifies the companies and sectors it affects, and scores the exposure of a portfolio."
    links={[{ label: "Live site", href: "https://regul-ai.vercel.app" }]}
  >
    <Block title="Demo"><p>Our access to AWS Bedrock ended with the datathon, so this recording shows the full workflow as it ran live.</p><Video src="https://drive.google.com/file/d/1BvmcJRrGGzl15Fru2iU-1DnLWqhQrGwJ/preview" title="RegulAI demo" /></Block>
    <Block title="From regulation to insight"><Steps items={[
      ["Upload", "The user uploads or pastes a regulation in the React interface."],
      ["Analyze", "AWS Lambda cleans the text and stores it in S3. Bedrock summarizes it and Comprehend extracts the entities."],
      ["Enrich", "The entities drive Yahoo Finance lookups for tickers and sectors."],
      ["Score", "A risk engine ranks sector and holding exposure."],
      ["Present", "Insights appear in the dashboard and in AWS QuickSight."],
    ]} /></Block>
    <Block title="My contributions"><Points items={[
      "Designed the serverless workflow from API Gateway to Lambda, Bedrock, and Comprehend.",
      "Built the React and Vite front end, including uploads and the insights view.",
      "Developed the portfolio risk calculation: sector scoring, exposure changes, and hedging guidance.",
      "Recorded the demo once the datathon's AWS credits expired.",
    ]} /></Block>
    <Block title="Stack"><Spec rows={[["Front end", "React, Vite, Tailwind CSS"], ["Serverless", "AWS API Gateway, Lambda, S3"], ["AI", "AWS Bedrock (Claude), AWS Comprehend"], ["Market data", "Yahoo Finance"], ["Reporting", "AWS QuickSight"]]} /></Block>
  </CaseStudy>
}
