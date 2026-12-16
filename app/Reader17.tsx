"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/customer-onboarding-support", "/services/knowledge-operations", "/services/renewal-coordination", "/services/customer-feedback-operations", "/services/customer-health-operations", "/services/escalation-coordination", "/services/adoption-follow-up", "/services/business-review-preparation"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
