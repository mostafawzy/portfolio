import type { Metadata } from 'next';
import './globals.css';
import { Header } from './ui';
export const metadata: Metadata={title:'Mostafa Mohamed | AI Engineering Portfolio',description:'AI and Agentic AI engineering projects and professional experience.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main></body></html>}