import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Task Management", "description": "The work includes centralized task assignment and tracking system, prioritization framework for customer success activities.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-task-management"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-task-management.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-task-management")!; return <Landing s={s}/>}
