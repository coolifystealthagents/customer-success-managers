import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Metrics Dashboard", "description": "The work includes customizable dashboards displaying critical success metrics, regular data updates and insights.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-metrics-dashboard"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-metrics-dashboard.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-metrics-dashboard")!; return <Landing s={s}/>}
