import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Risk Assessment", "description": "The work includes risk assessment frameworks tailored to customer success, risk scoring and prioritization reports.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-risk-assessment"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-risk-assessment.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-risk-assessment")!; return <Landing s={s}/>}
