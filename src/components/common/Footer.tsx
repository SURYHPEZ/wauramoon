import { Box, Container, Grid, Stack, Text, Link, Flex, Heading } from '@chakra-ui/react';
import { PageLandingFieldsFragment } from '@src/lib/__generated/sdk';
import { useLocale } from '@src/context/LocaleContext';

interface FooterProps {
  landingPageZh?: PageLandingFieldsFragment | null;
  landingPageEn?: PageLandingFieldsFragment | null;
}

export const Footer = ({ landingPageZh, landingPageEn }: FooterProps) => {
  const { locale } = useLocale();
  
  // Select the correct data based on current locale
  const landingPage = locale === 'en' ? landingPageEn : landingPageZh;
  
  // Get footer data from Contentful or use fallbacks
  const footerAddress = landingPage?.footerAddress || '台北市大安區';
  const footerPhone = landingPage?.footerPhone || '+886 2 1234 5678';
  const footerEmail = landingPage?.footerEmail || 'hello@wauramoon.com';
  const footerBusinessHours = landingPage?.footerBusinessHours || '';
  const footerBrandDescription = landingPage?.footerBrandDescription || '在瓦閒，我們相信美是生活的修行。\n器以載道，花為心聲，讓每一天都成為藝術。';
  return (
    <Box
      as="footer"
      position="relative"
      py={{ base: 16, md: 24 }}
      overflow="hidden"
    >
      <Box position="absolute" inset={0} bg="#2C2C2C" />
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        h="1px"
        bgGradient="linear(to-r, transparent, #8B7355, transparent)"
        opacity={0.25}
      />

      <Container maxW="6xl" position="relative" zIndex={10} px={{ base: 6, lg: 12 }}>
        <Grid
          templateColumns={{ base: '1fr', md: '1fr 1fr', lg: 'repeat(4, 1fr)' }}
          gap={{ base: 10, lg: 8 }}
        >
          {/* Brand Column */}
          <Box gridColumn={{ lg: 'span 2' }}>
            <Heading
              as="h3"
              fontSize="2xl"
              color="#FAF8F5"
              letterSpacing="0.25em"
              mb={5}
              fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
              fontWeight={500}
            >
              瓦閒
            </Heading>
            <Text fontSize="xs" color="#8B8B8B" letterSpacing="0.2em" mb={2}>
              WAURAMOON
            </Text>
            <Box w={12} h="1px" bg="#8B7355" mb={5} opacity={0.6} />
            <Text
              color="#6B6B6B"
              lineHeight="tall"
              letterSpacing="0.05em"
              fontSize="sm"
              maxW="sm"
              whiteSpace="pre-line"
            >
              {footerBrandDescription}
            </Text>
          </Box>

          {/* 探索 Column */}
          <Box>
            <Heading
              as="h4"
              fontSize="sm"
              color="#FAF8F5"
              letterSpacing="0.15em"
              mb={5}
              fontWeight={500}
            >
              探索
            </Heading>
            <Stack spacing={3}>
              {['關於瓦閒', '器物', '花植', '養護服務', '主理人'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  fontSize="sm"
                  color="#6B6B6B"
                  _hover={{ color: '#FAF8F5' }}
                  transition="color 0.3s"
                  letterSpacing="0.1em"
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Box>

          {/* 聯繫 Column */}
          <Box>
            <Heading
              as="h4"
              fontSize="sm"
              color="#FAF8F5"
              letterSpacing="0.15em"
              mb={5}
              fontWeight={500}
            >
              聯繫
            </Heading>
            <Stack spacing={3}>
              {footerAddress && (
                <Link
                  href="#"
                  display="flex"
                  alignItems="center"
                  gap={3}
                  fontSize="sm"
                  color="#6B6B6B"
                  _hover={{ color: '#FAF8F5' }}
                  transition="color 0.3s"
                  letterSpacing="0.05em"
                >
                  <Box as="span" color="#8B7355">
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
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </Box>
                  <span>{footerAddress}</span>
                </Link>
              )}
              {footerPhone && (
                <Link
                  href={`tel:${footerPhone.replace(/\s/g, '')}`}
                  display="flex"
                  alignItems="center"
                  gap={3}
                  fontSize="sm"
                  color="#6B6B6B"
                  _hover={{ color: '#FAF8F5' }}
                  transition="color 0.3s"
                  letterSpacing="0.05em"
                >
                  <Box as="span" color="#8B7355">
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
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </Box>
                  <span>{footerPhone}</span>
                </Link>
              )}
              {footerEmail && (
                <Link
                  href={`mailto:${footerEmail}`}
                  display="flex"
                  alignItems="center"
                  gap={3}
                  fontSize="sm"
                  color="#6B6B6B"
                  _hover={{ color: '#FAF8F5' }}
                  transition="color 0.3s"
                  letterSpacing="0.05em"
                >
                  <Box as="span" color="#8B7355">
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
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                  </Box>
                  <span>{footerEmail}</span>
                </Link>
              )}
              {footerBusinessHours && (
                <Text
                  display="flex"
                  alignItems="center"
                  gap={3}
                  fontSize="sm"
                  color="#6B6B6B"
                  letterSpacing="0.05em"
                >
                  <Box as="span" color="#8B7355">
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
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </Box>
                  <span>{footerBusinessHours}</span>
                </Text>
              )}
              <Link
                href="#"
                display="flex"
                alignItems="center"
                gap={3}
                fontSize="sm"
                color="#6B6B6B"
                _hover={{ color: '#FAF8F5' }}
                transition="color 0.3s"
                letterSpacing="0.05em"
              >
                <Box as="span" color="#8B7355">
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
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </Box>
                <span>@wauramoon</span>
              </Link>
            </Stack>
          </Box>
        </Grid>

        {/* Copyright */}
        <Box mt={12} pt={6} borderTop="1px solid" borderColor="#3A3A3A">
          <Flex
            direction={{ base: 'column', md: 'row' }}
            justify={{ md: 'space-between' }}
            alignItems="center"
            gap={4}
          >
            <Text fontSize="xs" color="#5A5A5A" letterSpacing="0.1em">
              © 2024 瓦閒 WAURAMOON. All rights reserved.
            </Text>
            <Flex alignItems="center" gap={6}>
              <Link
                href="#"
                fontSize="xs"
                color="#5A5A5A"
                _hover={{ color: '#8B8B8B' }}
                letterSpacing="0.1em"
                transition="color 0.3s"
              >
                隱私政策
              </Link>
              <Link
                href="#"
                fontSize="xs"
                color="#5A5A5A"
                _hover={{ color: '#8B8B8B' }}
                letterSpacing="0.1em"
                transition="color 0.3s"
              >
                使用條款
              </Link>
            </Flex>
          </Flex>
        </Box>

        {/* Decorative Logo */}
        <Box mt={10} display="flex" justifyContent="center">
          <Box
            w={14}
            h={14}
            border="1px solid"
            borderColor="#8B7355"
            opacity={0.25}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text fontSize="xl" color="#8B7355" fontFamily="'Noto Serif TC', 'Noto Serif SC', serif" fontWeight={500}>
              瓦
            </Text>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
