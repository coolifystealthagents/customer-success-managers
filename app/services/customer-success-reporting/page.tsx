import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Reporting Services", "description": "The work includes comprehensive reports on customer success metrics, dashboard setup for real-time monitoring.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-reporting"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-reporting.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-reporting")!; return <Landing s={s}/>}
