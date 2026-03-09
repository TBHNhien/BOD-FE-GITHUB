import PersonalInformation from '@/views/User/PersonalInformation';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Personal Information",
    description: 'MebiFarm User',
    keywords: [`mebifarm, user, personal information`],
  };
}

export default async function UserPage() {
  return (
    <PersonalInformation />
  )
}
