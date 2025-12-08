import { ChakraProvider } from '@chakra-ui/react';
import { ContentfulLivePreviewProvider } from '@contentful/live-preview/react';
// import localFont from '@next/font/local';
import { appWithTranslation } from 'next-i18next';
import type { AppProps } from 'next/app';
import { useRouter } from "next/router"

import { Layout } from '@src/components/templates/layout';
import { theme } from '@src/theme';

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

const App = ({ Component, pageProps }: AppProps) => {
  const router = useRouter()

  return (
    <ContentfulLivePreviewProvider
      locale={router.locale || 'en-US'}
      enableInspectorMode={pageProps.previewActive}
      enableLiveUpdates={pageProps.previewActive}>
      <ChakraProvider
        theme={{
          ...theme,
          // fonts: {
          //   heading: `${spaceGrotesk.style.fontFamily}, ${theme.fonts.heading}`,
          //   body: `${spaceGrotesk.style.fontFamily}, ${theme.fonts.body}`,
          // },
        }}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ChakraProvider>
    </ContentfulLivePreviewProvider>
  );
};

export default appWithTranslation(App);
