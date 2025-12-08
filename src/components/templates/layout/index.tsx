import React from 'react';
import { Box } from '@chakra-ui/react';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box>
      <main>{children}</main>
    </Box>
  );
};
