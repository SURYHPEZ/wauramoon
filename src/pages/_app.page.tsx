import { ChakraProvider } from '@chakra-ui/react';
import { ContentfulLivePreviewProvider } from '@contentful/live-preview/react';
// import localFont from 'next/font/local';
import type { AppProps } from 'next/app';
import { useRouter } from "next/router"
import { appWithTranslation } from 'next-i18next';

import { Layout } from '@src/components/templates/layout';
import { theme } from '@src/theme';
import { LocaleProvider } from '@src/context/LocaleContext';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';

// const spaceGrotesk = localFont({
//   src: [
//     {
//       path: './utils/fonts/space-grotesk-v13-latin-300.woff',
//       weight: '300',
//       style: 'normal',
//     },
//     // ... other weights
//   ],
// });

interface CustomPageProps {
  landingPageZh?: PageLandingFieldsFragment | null;
  landingPageEn?: PageLandingFieldsFragment | null;
  previewActive?: boolean;
  [key: string]: unknown;
}

const App = ({ Component, pageProps }: AppProps<CustomPageProps>) => {
  const router = useRouter();
  
  // Get landing page data from pageProps
  const customProps = pageProps as CustomPageProps;
  const landingPageZh = customProps.landingPageZh;
  const landingPageEn = customProps.landingPageEn;

  // Get locale from router, fallback to defaultLocale or zh-CN
  const currentLocale = router.locale || router.defaultLocale || 'zh-CN';

  return (
    <LocaleProvider>
      <ContentfulLivePreviewProvider
        locale={currentLocale}
        enableInspectorMode={pageProps.previewActive ?? false}
        enableLiveUpdates={pageProps.previewActive ?? false}>
        <ChakraProvider
          theme={{
            ...theme,
            // fonts: {
            //   heading: `${spaceGrotesk.style.fontFamily}, ${theme.fonts.heading}`,
            //   body: `${spaceGrotesk.style.fontFamily}, ${theme.fonts.body}`,
            // },
          }}>
          <Layout landingPageZh={landingPageZh} landingPageEn={landingPageEn}>
            <Component {...pageProps} />
          </Layout>
        </ChakraProvider>
      </ContentfulLivePreviewProvider>
    </LocaleProvider>
  );
};

export default appWithTranslation(App);
