import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Communication Workflow Design", "description": "The work includes customized communication workflow blueprints, content calendar and messaging templates.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-communication-workflow"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-communication-workflow.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-communication-workflow")!; return <Landing s={s}/>}
