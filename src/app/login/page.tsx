import HomePage from '@/views/HomePage';
import { Metadata } from 'next';


export async function generateMetadata(): Promise<Metadata> {
  // const cookieStore = cookies();
  // const lang = cookieStore.get(LOCALE_COOKIE)?.value || 'en';
  // const res = await getHomepageData(lang);
  // const data = res.items[0];
  // const title = data?.title;
  // const slug = [data?.meta.slug];
  return {
    title: "",
<<<<<<< HEAD:src/app/[locale]/(main)/page.tsx
    description: 'MEBIPHA',
=======
    description: 'MebiFarm',
>>>>>>> origin/develop:src/app/login/page.tsx
    keywords: "",
  };
}

export default async function Home() {
  return (
    <HomePage />
  );
}
