import { Box, Container, Grid, Heading, Text, Flex, Image } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { BLOCKS, Document } from '@contentful/rich-text-types';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';

const MotionBox = motion.create(Box);

// Rich text rendering options for founder bio
const bioRenderOptions = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node: unknown, children: React.ReactNode) => (
      <Text mb={5} fontSize="sm">{children}</Text>
    ),
  },
};

interface FounderSectionProps {
  landingPage?: PageLandingFieldsFragment | null;
}

export const FounderSection = ({ landingPage }: FounderSectionProps) => {
  const founderName = landingPage?.founderName || '張薔';
  const founderTitle = landingPage?.founderTitle || '瓦閒主理人';
  const founderBio = landingPage?.founderBio?.json as Document | undefined;
  const founderPicture = landingPage?.founderPicture?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
  return (
    <Box
      as="section"
      id="founder"
      position="relative"
      py={{ base: 24, md: 32 }}
      overflow="hidden"
    >
      <Box position="absolute" inset={0} bg="#FAF8F5" />
      <Box
        position="absolute"
        top={0}
        right={0}
        w="50%"
        h="full"
        bgGradient="linear(135deg, transparent, rgba(212, 196, 181, 0.1), transparent)"
        filter="blur(100px)"
      />

      <Container maxW="6xl" position="relative" zIndex={10} px={{ base: 6, lg: 12 }}>
        <Grid
          templateColumns={{ base: '1fr', lg: '3fr 2fr' }}
          gap={{ base: 12, lg: 16 }}
          alignItems="center"
        >
          {/* Text Section */}
          <MotionBox
            order={{ base: 2, lg: 1 }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Flex alignItems="center" gap={4} mb={8}>
              <Box w={12} h="1px" bg="#8B7355" />
              <Text fontSize="xs" letterSpacing="0.35em" color="#8B7355" fontWeight={400}>
                主理人
              </Text>
            </Flex>

            <Box mb={6}>
              <Text fontSize="5xl" color="#D4C4B5" lineHeight="none" fontFamily="'Noto Serif TC', 'Noto Serif SC', serif">
                &quot;
              </Text>
            </Box>

            <Box color="#5A5A5A" lineHeight="1.9" letterSpacing="0.05em">
              {founderBio ? (
                documentToReactComponents(founderBio, bioRenderOptions)
              ) : (
                <>
                  <Text fontSize={{ base: 'base', md: 'lg' }} mb={5} fontFamily="'Noto Serif TC', 'Noto Serif SC', serif" fontWeight={400} color="#3A3A3A">
                    瓦閒的伊始，源自於對中古手工器物的熱愛，對「素心之美」的好奇探尋與粗淺實踐。
                  </Text>
                  <Text mb={5} fontSize="sm">
                    我喜歡器物在實用之外還能亮顯出的本真——當它們融入生活，會呈現出一種沉澱於日常又超然物上的美。包羅萬象、生動、細膩，這種不刻意、不完美的特質，如自然般沁然，不帶批判地循環著我們收聯得感。
                  </Text>
                  <Text fontSize="sm">
                    瓦閒不僅讓集國內外手工器物，也逐漸成長為一個美學學習的角落。我們以淘藝為原點，連結相近氣質的創作者，透過茶、花、音樂、書畫、空間等方式，將這份美感編織進入日生活。我們也希望透過設計與藝術，將這種感動傳遞每日的視角，終會接得道更多元美感的恆雅。
                  </Text>
                </>
              )}
            </Box>

            <Box mt={10} pt={6} borderTop="1px solid" borderColor="#E0D5C8">
              <Text color="#8B7355" letterSpacing="0.15em" fontSize="sm">
                ———（{founderTitle}）{founderName}
              </Text>
            </Box>
          </MotionBox>

          {/* Image Section */}
          <MotionBox
            order={{ base: 1, lg: 2 }}
            position="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Box position="relative">
              <Box
                position="relative"
                style={{ aspectRatio: '3/4' }}
                overflow="hidden"
                bg="#E8E0D5"
              >
                <Image
                  src={founderPicture}
                  alt={founderName}
                  w="full"
                  h="full"
                  objectFit="cover"
                  filter="grayscale(20%)"
                />
                <Box
                  position="absolute"
                  inset={0}
                  bgGradient="linear(to-t, rgba(44, 44, 44, 0.1), transparent)"
                />
              </Box>
              <Box
                position="absolute"
                inset={-3}
                border="1px solid"
                borderColor="#8B7355"
                opacity={0.15}
                zIndex={-1}
              />
              <Box
                position="absolute"
                bottom={-6}
                left={-6}
                w={20}
                h={20}
                border="1px solid"
                borderColor="#8B7355"
                opacity={0.25}
                bg="#FAF8F5"
              />
              <Box
                position="absolute"
                bottom={6}
                right={-3}
                bg="#2C2C2C"
                color="#FAF8F5"
                px={5}
                py={3}
              >
                <Text fontSize="xs" letterSpacing="0.25em" fontWeight={400}>
                  {founderTitle}
                </Text>
                <Text fontSize="lg" letterSpacing="0.15em" mt={1} fontFamily="'Noto Serif TC', 'Noto Serif SC', serif" fontWeight={500}>
                  {founderName}
                </Text>
              </Box>
            </Box>
          </MotionBox>
        </Grid>
      </Container>
    </Box>
  );
};
