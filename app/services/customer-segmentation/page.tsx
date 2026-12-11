import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Segmentation and Prioritization", "description": "The work includes segmentation models categorizing customers by value and risk, prioritization frameworks for resource allocation.", "alternates": {"canonical": "https://customersuccessmanagers.com/services/customer-segmentation"}, "openGraph": {"images": ["https://customersuccessmanagers.com/service-photos/customer-segmentation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-segmentation")!; return <Landing s={s}/>}
