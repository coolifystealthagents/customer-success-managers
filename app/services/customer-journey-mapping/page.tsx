import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Journey Mapping Services", "description": "The work includes detailed customer journey maps highlighting touchpoints, analysis reports identifying pain points and opportunities.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-journey-mapping"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-journey-mapping.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-journey-mapping")!; return <Landing s={s}/>}
