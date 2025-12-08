import { Box, Container, Flex, Text, Grid } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { BLOCKS, Document } from '@contentful/rich-text-types';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';

const MotionBox = motion.create(Box);

// Rich text rendering options for quote
const quoteRenderOptions = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node: unknown, children: React.ReactNode) => (
      <Text
        fontSize={{ base: 'lg', md: 'xl' }}
        lineHeight="tall"
        color="#3A3A3A"
        letterSpacing="0.05em"
        fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
        fontWeight={400}
      >
        {children}
      </Text>
    ),
  },
};

// Rich text rendering options for description
const descriptionRenderOptions = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node: unknown, children: React.ReactNode) => (
      <Text mb={5}>{children}</Text>
    ),
  },
};

interface AboutSectionProps {
  about?: PageLandingFieldsFragment | null;
}

export const AboutSection = ({ about }: AboutSectionProps) => {
  // Fallback content if no Contentful data
  const quoteText = about?.aboutQuoteText?.json as Document | undefined;
  const quoteSource = about?.aboutQuoteSource ?? '——— 紀伯倫，《先知・論美》';
  const description = about?.aboutDescription?.json as Document | undefined;
  const imageUrl =
    about?.aboutImage?.url ??
    'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
  const imageCaption = about?.aboutImageCaption ?? '承古韻 · 啟新章';

  return (
    <Box
      as="section"
      id="about"
      position="relative"
      py={{ base: 24, md: 32 }}
      overflow="hidden"
    >
      {/* Background Gradient */}
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-b, #FAF8F5, #F0EBE4, #E8E0D5)"
      />
      <Box
        position="absolute"
        top={0}
        left={0}
        w="full"
        h="1px"
        bgGradient="linear(to-r, transparent, #8B7355, transparent)"
        opacity={0.25}
      />

      <Container maxW="6xl" position="relative" zIndex={10} px={{ base: 6, lg: 12 }}>
        <Grid
          templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
          gap={{ base: 12, lg: 20 }}
          alignItems="center"
        >
          {/* Image Section */}
          <MotionBox
            position="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Box position="relative" overflow="hidden" style={{ aspectRatio: '3/4' }}>
              <Box
                position="absolute"
                inset={4}
                border="1px solid"
                borderColor="#8B7355"
                opacity={0.25}
              />
              <Box position="absolute" inset={0} bgGradient="linear(to-br, #D4C4B5, #A89080)">
                <Box
                  as="img"
                  src={imageUrl}
                  alt={about?.aboutImage?.description ?? '古瓷器'}
                  w="full"
                  h="full"
                  objectFit="cover"
                  mixBlendMode="multiply"
                  opacity={0.9}
                />
              </Box>
              <Box position="absolute" bottom={8} right={8} textAlign="right">
                <Text
                  fontSize="xs"
                  letterSpacing="0.25em"
                  color="#2C2C2C"
                  bg="#FAF8F5"
                  opacity={0.9}
                  px={4}
                  py={2}
                >
                  {imageCaption}
                </Text>
              </Box>
            </Box>
            <Box
              position="absolute"
              bottom={-6}
              right={-6}
              w={28}
              h={28}
              border="1px solid"
              borderColor="#8B7355"
              opacity={0.15}
              bg="#FAF8F5"
            />
          </MotionBox>

          {/* Text Section */}
          <MotionBox
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Flex alignItems="center" gap={4} mb={8}>
              <Box w={12} h="1px" bg="#8B7355" />
              <Text fontSize="xs" letterSpacing="0.35em" color="#8B7355" fontWeight={400}>
                關於瓦閒
              </Text>
            </Flex>

            <Box
              position="relative"
              py={6}
              pl={6}
              mb={8}
              borderLeft="1px solid"
              borderColor="#8B7355"
              _before={{
                content: '""',
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '1px',
                bg: '#8B7355',
                opacity: 0.4,
              }}
            >
              {quoteText ? (
                documentToReactComponents(quoteText, quoteRenderOptions)
              ) : (
                <Text
                  fontSize={{ base: 'lg', md: 'xl' }}
                  lineHeight="tall"
                  color="#3A3A3A"
                  letterSpacing="0.05em"
                  fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
                  fontWeight={400}
                >
                  「美是永生攬鏡自照，
                  <br />
                  但你就是永生，你也是鏡子。」
                </Text>
              )}
              <Text mt={5} fontSize="xs" color="#8B8B8B" letterSpacing="0.15em">
                {quoteSource}
              </Text>
            </Box>

            <Box
              color="#5A5A5A"
              lineHeight="1.9"
              letterSpacing="0.05em"
              fontSize={{ base: 'sm', md: 'base' }}
            >
              {description ? (
                documentToReactComponents(description, descriptionRenderOptions)
              ) : (
                <>
                  <Text mb={5}>
                    瓦聞的伊始，源自於我對中古手工器的熱愛，對「無心之美」的好奇探尋與粗淺實踐。
                  </Text>
                  <Text mb={5}>
                    我喜歡器物在實用之外偶爾流露出的本真——當它們融入生活，會呈現出一種沉浸於日常又超然其上的美，它朦朧、生動、耐讀。這種不刻意、不完美的特質，如自然般坦然，不帶批判地審視著我們也被我們審視。
                  </Text>
                  <Text>
                    如今，瓦聞不僅匯集國內外手工器物，也逐漸成長為一個美學發生的角落。我們以陶藝為原點，連結相近氣息的創作者，透過茶、花、音樂、書畫、空間等方式，將這份美感編織進當下生活。我們也希望透過設計與服務，將這種觀看日常的視角，輕盈地傳遞給更多追求多元美感的個體。
                  </Text>
                </>
              )}
            </Box>

            <Flex pt={8} alignItems="center" gap={4}>
              <Text fontSize="lg" color="#8B7355">
                ✦
              </Text>
              <Box flex={1} h="1px" bgGradient="linear(to-r, #8B7355, transparent)" opacity={0.4} />
            </Flex>
          </MotionBox>
        </Grid>
      </Container>
    </Box>
  );
};
