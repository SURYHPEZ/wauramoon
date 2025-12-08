import { GetStaticProps, InferGetStaticPropsType } from 'next';
import { Box } from '@chakra-ui/react';

import { Hero } from '@src/components/home/Hero';
import { AboutSection } from '@src/components/home/AboutSection';
import { ProductsSection } from '@src/components/home/ProductsSection';
import { ServicesSection } from '@src/components/home/ServicesSection';
import { FounderSection } from '@src/components/home/FounderSection';
import { client } from '@src/lib/client';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';
import { useLocale } from '@src/context/LocaleContext';

interface PageProps {
  landingPageZh: PageLandingFieldsFragment | null;
  landingPageEn: PageLandingFieldsFragment | null;
}

const Page = ({ landingPageZh, landingPageEn }: InferGetStaticPropsType<typeof getStaticProps>) => {
  const { locale } = useLocale();
  
  // Select the correct data based on current locale
  const landingPage = locale === 'en' ? landingPageEn : landingPageZh;

  return (
    <Box>
      <Hero />
      <AboutSection about={landingPage} />
      <ProductsSection landingPage={landingPage} />
      <ServicesSection />
      <FounderSection landingPage={landingPage} />
    </Box>
  );
};

export const getStaticProps: GetStaticProps<PageProps> = async () => {
  try {
    // Fetch both Chinese and English data
    const [dataZh, dataEn] = await Promise.all([
      client.pageLanding({ locale: 'zh-CN', preview: false }),
      client.pageLanding({ locale: 'en', preview: false }),
    ]);

    const landingPageZh = dataZh.pageLandingCollection?.items[0] ?? null;
    const landingPageEn = dataEn.pageLandingCollection?.items[0] ?? null;

    return {
      props: {
        landingPageZh,
        landingPageEn,
      },
      revalidate: 60, // ISR: 1 minute
    };
  } catch (error) {
    console.error('Error fetching landing page data:', error);
    return {
      props: {
        landingPageZh: null,
        landingPageEn: null,
      },
      revalidate: 60,
    };
  }
};

export default Page;

