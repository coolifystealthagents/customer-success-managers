import type {Metadata} from 'next';
import {ContactExperience} from '../experience';
import {LeadForm} from '@/components/LeadForm';
import TeamFilm from "../TeamFilm";

export const metadata:Metadata={title:'Contact Us',description:'Discuss your support needs in a free consultation.',alternates:{canonical:'/contact-us'}};
export default function Page(){return <><ContactExperience><LeadForm source="contact-page-consultation"/></ContactExperience>
<TeamFilm page="contact" /></>}
