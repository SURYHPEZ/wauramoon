import { Box, Container, Flex, Heading, Text, SimpleGrid, Image, Stack, Button } from '@chakra-ui/react';

interface FeatureSectionProps {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  reverse?: boolean;
  type?: 'text-image' | 'grid' | 'quote';
  items?: Array<{ title: string; image: string; description?: string }>;
}

export const FeatureSection = ({ title, description, imageSrc, imageAlt, reverse, type = 'text-image', items }: FeatureSectionProps) => {
  if (type === 'quote') {
    return (
      <Box py={20} bg="bg.primary">
        <Container maxW="container.lg" textAlign="center">
          <Heading size="xl" mb={6} fontWeight="light" lineHeight="tall">
            {title}
          </Heading>
          <Text fontSize="lg" color="text.primary" maxW="2xl" mx="auto">
            {description}
          </Text>
        </Container>
      </Box>
    );
  }

  if (type === 'grid' && items) {
    return (
      <Box py={20} bg="bg.primary">
        <Container maxW="container.xl">
           <Flex justifyContent="space-between" alignItems="center" mb={12}>
            <Heading size="xl" fontWeight="light">{title}</Heading>
             <Button variant="link" color="text.primary">查看更多</Button>
          </Flex>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {items.map((item, index) => (
              <Box key={index} role="group">
                <Box overflow="hidden" mb={4}>
                  <Image src={item.image} alt={item.title} w="full" h="400px" objectFit="cover" transition="transform 0.3s" _groupHover={{ transform: 'scale(1.05)' }} />
                </Box>
                <Heading size="md" mb={2} fontWeight="normal">{item.title}</Heading>
                {item.description && <Text color="gray.600">{item.description}</Text>}
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>
    );
  }

  return (
    <Box py={20} bg="bg.primary">
      <Container maxW="container.xl">
        <Flex direction={{ base: 'column', md: reverse ? 'row-reverse' : 'row' }} alignItems="center" gap={16}>
          <Box flex={1}>
            <Image src={imageSrc} alt={imageAlt || title} w="full" h="600px" objectFit="cover" />
          </Box>
          <Box flex={1}>
            <Heading size="2xl" mb={6} fontWeight="light">{title}</Heading>
            <Text fontSize="lg" mb={8} lineHeight="tall" color="text.primary">
              {description}
            </Text>
             <Button variant="outline" borderColor="text.primary" color="text.primary" borderRadius="none" px={8} _hover={{ bg: 'text.primary', color: 'bg.primary' }}>
              了解更多
            </Button>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};
