import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Team Collaboration Platform Support", "description": "The work includes deployment of collaboration software tailored for customer success teams, configuration of task management and communication channels.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-team-collaboration"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-team-collaboration.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-team-collaboration")!; return <Landing s={s}/>}
