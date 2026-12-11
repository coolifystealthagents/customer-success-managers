import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Automation Tools Support", "description": "The work includes identification of automation opportunities in customer success workflows, implementation of automation tools and software.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-automation"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-automation")!; return <Landing s={s}/>}
