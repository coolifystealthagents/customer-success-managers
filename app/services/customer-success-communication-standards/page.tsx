import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Communication Standards", "description": "The work includes development of standardized communication templates, training materials for customer success teams on communication best practices.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-communication-standards"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-communication-standards.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-communication-standards")!; return <Landing s={s}/>}
