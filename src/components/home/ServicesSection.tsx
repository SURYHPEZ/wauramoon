import { Box, Container, Grid, Heading, Text, Button, Flex, Image } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);

interface Service {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    title: '植栽診斷',
    description: '專業的植物健康評估，找出問題根源，制定養護方案',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
      </svg>
    ),
  },
  {
    title: '定期養護',
    description: '提供週期性的澆水、施肥、修剪等專業養護服務',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"></path>
        <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"></path>
      </svg>
    ),
  },
  {
    title: '環境調整',
    description: '根據植物特性，提供最適宜的光照、溫度建議',
    image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2"></path>
        <path d="M12 20v2"></path>
        <path d="m4.93 4.93 1.41 1.41"></path>
        <path d="m17.66 17.66 1.41 1.41"></path>
        <path d="M2 12h2"></path>
        <path d="M20 12h2"></path>
        <path d="m6.34 17.66-1.41 1.41"></path>
        <path d="m19.07 4.93-1.41 1.41"></path>
      </svg>
    ),
  },
  {
    title: '換盆移植',
    description: '專業的換盆服務，讓植物在新環境中茁壯成長',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.8 19.6A2 2 0 1 0 14 16H2"></path>
        <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"></path>
        <path d="M9.8 4.4A2 2 0 1 1 11 8H2"></path>
      </svg>
    ),
  },
];

export const ServicesSection = () => {
  return (
    <Box
      as="section"
      id="services"
      position="relative"
      py={{ base: 24, md: 32 }}
      overflow="hidden"
    >
      {/* Background */}
      <Box
        position="absolute"
        inset={0}
        bgGradient="linear(to-b, #E8E0D5, #DDD5C8)"
      />
      <Box
        position="absolute"
        inset={0}
        opacity={0.02}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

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
            ✦ 服務 ✦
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
            花植養護
          </Heading>
          <Box
            mt={5}
            mx="auto"
            w={20}
            h="1px"
            bgGradient="linear(to-r, transparent, #8B7355, transparent)"
          />
          <Text
            mt={6}
            color="#5A5A5A"
            letterSpacing="0.08em"
            maxW="xl"
            mx="auto"
            lineHeight="tall"
            fontSize="sm"
          >
            用心呵護每一株生命，讓綠意在您的空間中長久綻放
          </Text>
        </MotionBox>

        {/* Services Grid */}
        <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={{ base: 6, lg: 8 }}>
          {services.map((service, index) => (
            <MotionBox
              key={index}
              role="group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Box position="relative" bg="#FAF8F5" overflow="hidden">
                <Flex direction={{ base: 'column', md: 'row' }}>
                  {/* Image */}
                  <Box
                    position="relative"
                    w={{ base: 'full', md: '40%' }}
                    style={{ aspectRatio: '1' }}
                    overflow="hidden"
                    minH={{ base: '250px', md: 'auto' }}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      w="full"
                      h="full"
                      objectFit="cover"
                      transition="transform 0.5s ease"
                      _groupHover={{ transform: 'scale(1.05)' }}
                    />
                    <Box
                      position="absolute"
                      inset={0}
                      bgGradient="linear(to-t, rgba(44, 44, 44, 0.2), transparent)"
                    />
                  </Box>

                  {/* Content */}
                  <Box flex={1} p={{ base: 6, md: 8 }} display="flex" flexDirection="column" justifyContent="center">
                    <Flex alignItems="center" gap={3} mb={5}>
                      <Box
                        w={10}
                        h={10}
                        borderRadius="full"
                        border="1px solid"
                        borderColor="#8B7355"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        color="#8B7355"
                        opacity={0.7}
                      >
                        {service.icon}
                      </Box>
                      <Box flex={1} h="1px" bgGradient="linear(to-r, #8B7355, transparent)" opacity={0.3} />
                    </Flex>
                    <Heading
                      as="h3"
                      fontSize="xl"
                      letterSpacing="0.1em"
                      color="#2C2C2C"
                      mb={3}
                      fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
                      fontWeight={500}
                    >
                      {service.title}
                    </Heading>
                    <Text
                      color="#6B6B6B"
                      lineHeight="tall"
                      letterSpacing="0.05em"
                      fontSize="sm"
                      mb={6}
                    >
                      {service.description}
                    </Text>
                    <Button
                      variant="unstyled"
                      display="inline-flex"
                      alignItems="center"
                      gap={2}
                      fontSize="sm"
                      letterSpacing="0.15em"
                      color="#8B7355"
                      _hover={{ color: '#5A4A3A' }}
                      transition="color 0.3s"
                      alignSelf="flex-start"
                      role="group"
                    >
                      <Box as="span">了解更多</Box>
                      <Box
                        as="span"
                        transition="transform 0.3s"
                        _groupHover={{ transform: 'translateX(4px)' }}
                      >
                        →
                      </Box>
                    </Button>
                  </Box>
                </Flex>
                {/* Decorative Corner */}
                <Box position="absolute" top={0} right={0} w={12} h={12} overflow="hidden">
                  <Box position="absolute" top={0} right={0} w="1px" h={6} bg="#8B7355" opacity={0.25} />
                  <Box position="absolute" top={0} right={0} h="1px" w={6} bg="#8B7355" opacity={0.25} />
                </Box>
              </Box>
            </MotionBox>
          ))}
        </Grid>

        {/* CTA Section */}
        <MotionBox
          mt={16}
          textAlign="center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Box
            display="inline-block"
            bg="#FAF8F5"
            px={10}
            py={6}
          >
            <Text
              color="#5A5A5A"
              letterSpacing="0.1em"
              mb={5}
              fontSize="sm"
            >
              預約諮詢，讓我們為您的植物健康把關
            </Text>
            <Button
              px={8}
              py={3}
              bg="#2C2C2C"
              color="#FAF8F5"
              fontSize="sm"
              letterSpacing="0.15em"
              fontWeight={400}
              borderRadius={0}
              _hover={{ bg: '#4A4A4A' }}
              transition="background-color 0.3s"
            >
              預約服務
            </Button>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
};
