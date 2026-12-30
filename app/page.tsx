import type {Metadata} from 'next';
import {HomeExperience} from './experience';
import TeamFilm from "./TeamFilm";

export const metadata:Metadata={title:"Customer Success Managers",description:"Give your customer success team the operational support to stay present. Organize onboarding, account signals, reviews, and follow-up around the relationships you want to build.",alternates:{canonical:"/"}};
export default function Page(){return <><><span hidden data-typography-page="home"/><HomeExperience/></>
<TeamFilm page="home" /></>}
