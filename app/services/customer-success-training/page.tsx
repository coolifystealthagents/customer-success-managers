import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Training Programs", "description": "The work includes customized training modules tailored to team needs, interactive workshops and role-playing scenarios.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-success-training"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-success-training.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-training")!; return <Landing s={s}/>}
