import React from 'react';
import { Box } from '@chakra-ui/react';
import { Navbar } from '@src/components/common/Navbar';
import { Footer } from '@src/components/common/Footer';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';

interface LayoutProps {
  children: React.ReactNode;
  landingPageZh?: PageLandingFieldsFragment | null;
  landingPageEn?: PageLandingFieldsFragment | null;
}

export const Layout = ({ children, landingPageZh, landingPageEn }: LayoutProps) => {
  return (
    <Box minH="100vh" bg="bg.primary">
      <Navbar />
      <main>{children}</main>
      <Footer landingPageZh={landingPageZh} landingPageEn={landingPageEn} />
    </Box>
  );
};
