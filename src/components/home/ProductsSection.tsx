import { Box, Container, Flex, Heading, Text, SimpleGrid, Image, Button, Link } from '@chakra-ui/react';
import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { BLOCKS, Document } from '@contentful/rich-text-types';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';
import { useLocale } from '@src/context/LocaleContext';

const MotionBox = motion.create(Box);

// Rich text rendering options for description
const descriptionRenderOptions = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node: unknown, children: React.ReactNode) => (
      <Text mb={0}>{children}</Text>
    ),
  },
};

interface ProductsSectionProps {
  landingPage?: PageLandingFieldsFragment | null;
}

export const ProductsSection = ({ landingPage }: ProductsSectionProps) => {
  const { locale } = useLocale();
  
  // Get categories from Contentful or use defaults
  const categories = useMemo(() => {
    return landingPage?.productsCategory?.filter((cat): cat is string => cat !== null) ?? ['瓷器', '花植'];
  }, [landingPage?.productsCategory]);
  
  const [activeFilter, setActiveFilter] = useState<string>(() => {
    const cats = landingPage?.productsCategory?.filter((cat): cat is string => cat !== null) ?? ['瓷器', '花植'];
    return cats[0] || '瓷器';
  });

  // Update activeFilter when locale or categories change
  // Use locale to detect language switches, and categories string to detect category changes
  useEffect(() => {
    if (categories.length > 0 && categories[0]) {
      setActiveFilter(categories[0]);
    }
  }, [locale, categories.join(',')]); // Depend on locale and categories string

  // Map products from Contentful
  const products = useMemo(() => {
    const artifactProducts = landingPage?.productsArtifactCollection?.items?.filter((p): p is NonNullable<typeof p> => p !== null) ?? [];
    const plantProducts = landingPage?.productsPlantCollection?.items?.filter((p): p is NonNullable<typeof p> => p !== null) ?? [];
    
    const allProducts = [
      ...artifactProducts.map((p) => ({
        id: p.sys.id,
        title: p.title || p.internalName || '',
        subCategory: p.subTitle || '',
        filterCategory: categories[0] || '瓷器',
        description: '',
        price: p.price ? `¥${p.price.toLocaleString()}` : '',
        image: p.coverImage?.url || '',
        isSellable: p.isSellable,
      })),
      ...plantProducts.map((p) => ({
        id: p.sys.id,
        title: p.title || p.internalName || '',
        subCategory: p.subTitle || '',
        filterCategory: categories[1] || '花植',
        description: '',
        price: p.price ? `¥${p.price.toLocaleString()}` : '',
        image: p.coverImage?.url || '',
        isSellable: p.isSellable,
      })),
    ];
    
    return allProducts;
  }, [landingPage, categories]);

  const filteredProducts = products.filter(
    (product) => product.filterCategory === activeFilter
  );

  // Fallback content
  const title = landingPage?.productsTitle || '器物與花植';
  const description = landingPage?.productsDescription?.json as Document | undefined;

  return (
    <Box
      as="section"
      id="products"
      position="relative"
      py={{ base: 24, md: 32 }}
    >
      <Box position="absolute" inset={0} bg="#FAF8F5" />
      <Container maxW="7xl" position="relative" zIndex={10} px={{ base: 6, lg: 12 }}>
        {/* Title Section */}
        <MotionBox
          textAlign="center"
          mb={16}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Text fontSize="xs" letterSpacing="0.35em" color="#8B7355">
            ✦ 雅物 ✦
          </Text>
          <Heading
            as="h2"
            mt={5}
            fontSize={{ base: '3xl', md: '4xl' }}
            letterSpacing="0.2em"
            color="#2C2C2C"
            fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
            fontWeight="500"
          >
            {title}
          </Heading>
          <Box
            mt={5}
            mx="auto"
            w={20}
            h="1px"
            bgGradient="linear(to-r, transparent, #8B7355, transparent)"
          />
          {description ? (
            <Box
              mt={6}
              color="#8B8B8B"
              letterSpacing="0.1em"
              maxW="xl"
              mx="auto"
              fontSize="sm"
            >
              {documentToReactComponents(description, descriptionRenderOptions)}
            </Box>
          ) : (
            <Text
              mt={6}
              color="#8B8B8B"
              letterSpacing="0.1em"
              maxW="xl"
              mx="auto"
              fontSize="sm"
            >
              每一件器物，皆承載著匠人的心意；每一盆花植，都蘊含著自然的生機
            </Text>
          )}
        </MotionBox>

        {/* Filter Buttons */}
        {categories.length > 1 && (
          <Flex justifyContent="center" gap={10} mb={12}>
            {categories.map((category) => (
              <Button
                key={category}
                variant="unstyled"
                fontSize="sm"
                letterSpacing="0.25em"
                pb={2}
                borderWidth={0}
                borderBottomWidth="1px"
                borderBottomStyle="solid"
                borderBottomColor={activeFilter === category ? '#8B7355' : 'transparent'}
                borderRadius={0}
                color={activeFilter === category ? '#2C2C2C' : '#8B8B8B'}
                transition="all 0.3s"
                fontWeight={activeFilter === category ? 500 : 400}
                _hover={{
                  color: '#4A4A4A',
                }}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </Button>
            ))}
          </Flex>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={{ base: 8, lg: 6 }}>
            {filteredProducts.map((product, index) => (
              <MotionBox
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href="/Product" _hover={{ textDecoration: 'none' }}>
                  <Box role="group" cursor="pointer">
                    <Box
                      position="relative"
                      overflow="hidden"
                      bg="#E8E0D5"
                      style={{ aspectRatio: '3/4' }}
                    >
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.title}
                          w="full"
                          h="full"
                          objectFit="cover"
                          transition="transform 0.5s ease"
                          _groupHover={{ transform: 'scale(1.05)' }}
                        />
                      ) : (
                        <Box w="full" h="full" bg="#E8E0D5" />
                      )}
                      {/* Hover Overlay */}
                      <Box
                        position="absolute"
                        inset={0}
                        bg="#2C2C2C"
                        opacity={0}
                        transition="opacity 0.4s"
                        _groupHover={{ opacity: 0.35 }}
                      />
                      {/* Hover Content */}
                      <Box
                        position="absolute"
                        inset={0}
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        justifyContent="center"
                        opacity={0}
                        transition="opacity 0.4s"
                        _groupHover={{ opacity: 1 }}
                      >
                        <Box textAlign="center" color="#FAF8F5" px={6}>
                          {/* Category Badge - Only show on hover, positioned above description */}
                          {product.subCategory && (
                            <Text
                              fontSize="xs"
                              letterSpacing="0.15em"
                              color="#FAF8F5"
                              bg="rgba(44, 44, 44, 0.6)"
                              px={3}
                              py={1}
                              display="inline-block"
                              mb={4}
                            >
                              {product.subCategory}
                            </Text>
                          )}
                          {product.description && (
                            <Text fontSize="sm" letterSpacing="0.1em" lineHeight="relaxed">
                              {product.description}
                            </Text>
                          )}
                          <Flex
                            mt={5}
                            alignItems="center"
                            justifyContent="center"
                            gap={2}
                            transform="translateY(10px)"
                            transition="transform 0.4s"
                            _groupHover={{ transform: 'translateY(0)' }}
                          >
                            <Text fontSize="xs" letterSpacing="0.15em">
                              詳細
                            </Text>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14"></path>
                              <path d="m12 5 7 7-7 7"></path>
                            </svg>
                          </Flex>
                        </Box>
                      </Box>
                      {/* Hover Border */}
                      <Box
                        position="absolute"
                        inset={3}
                        border="1px solid"
                        borderColor="#FAF8F5"
                        opacity={0}
                        pointerEvents="none"
                        transition="opacity 0.5s"
                        _groupHover={{ opacity: 0.25 }}
                      />
                    </Box>
                    <Box mt={5}>
                      <Heading
                        as="h3"
                        fontSize="base"
                        letterSpacing="0.1em"
                        color="#2C2C2C"
                        fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
                        fontWeight={500}
                        mb={2}
                      >
                        {product.title}
                      </Heading>
                      {product.price && (
                        <Text fontSize="sm" color="#8B7355" letterSpacing="0.1em">
                          {product.price}
                        </Text>
                      )}
                    </Box>
                  </Box>
                </Link>
              </MotionBox>
            ))}
          </SimpleGrid>
        ) : (
          <Box textAlign="center" py={12}>
            <Text color="#8B8B8B" fontSize="sm">
              暫無產品
            </Text>
          </Box>
        )}

        {/* View All Link */}
        <Box mt={12} textAlign="center">
          <Link
            href="/Products"
            display="inline-flex"
            alignItems="center"
            gap={2}
            fontSize="sm"
            letterSpacing="0.15em"
            color="#5A5A5A"
            _hover={{ color: '#2C2C2C' }}
            transition="color 0.3s"
            role="group"
          >
            <Box as="span">瀏覽全部</Box>
            <Box
              as="span"
              transition="transform 0.3s"
              _groupHover={{ transform: 'translateX(4px)' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </Box>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};
