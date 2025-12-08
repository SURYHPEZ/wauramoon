import { useTranslation } from 'next-i18next';
import { Box, Heading, Text } from '@chakra-ui/react';

const Page = () => {
  const { t } = useTranslation();

  return (
    <Box p={10}>
      <Heading>Welcome to Waruamoon</Heading>
      <Text>Initialized from template-ecommerce-webapp-nextjs</Text>
    </Box>
  );
};

export default Page;
