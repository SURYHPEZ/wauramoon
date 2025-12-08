import { Box, Flex, Text, VStack, Heading } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);
const MotionHeading = motion.create(Heading);
const MotionText = motion.create(Text);

export const Hero = () => {
  return (
    <Box
      as="section"
      position="relative"
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      overflow="hidden"
    >
      {/* Background Gradient */}
      <Box position="absolute" inset={0}>
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(to-b, #EDE8E3, #F5F1EB, #FAF8F5)"
        />
        {/* Decorative Blur Circles */}
        <Box
          position="absolute"
          top="10%"
          right="5%"
          w="600px"
          h="600px"
          borderRadius="full"
          bg="radial-gradient(circle, rgba(212, 196, 181, 0.3) 0%, transparent 70%)"
          filter="blur(80px)"
        />
        <Box
          position="absolute"
          bottom="20%"
          left="5%"
          w="500px"
          h="500px"
          borderRadius="full"
          bg="radial-gradient(circle, rgba(168, 197, 181, 0.2) 0%, transparent 70%)"
          filter="blur(100px)"
        />
      </Box>

      {/* Decorative Lines */}
      <MotionBox
        position="absolute"
        top={32}
        left={{ base: 8, md: 20 }}
        w="1px"
        h={32}
        bgGradient="linear(to-b, transparent, #8B7355, transparent)"
        opacity={0.4}
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 0.4, height: 128 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
      <MotionBox
        position="absolute"
        top={48}
        right={{ base: 12, md: 32 }}
        w={20}
        h="1px"
        bgGradient="linear(to-r, transparent, #8B7355, transparent)"
        opacity={0.4}
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 0.4, width: 80 }}
        transition={{ duration: 1.5, delay: 0.7 }}
      />

      {/* Main Content */}
      <Box position="relative" zIndex={10} textAlign="center" px={6} maxW="4xl" mx="auto">
        {/* Star Icon */}
        <MotionBox
          mb={8}
          lineHeight={1}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Text
            fontSize="sm"
            letterSpacing="0.5em"
            color="#8B7355"
            display="inline-block"
            lineHeight={1}
          >
            ✦
          </Text>
        </MotionBox>

        {/* Main Title */}
        <MotionHeading
          as="h1"
          position="relative"
          fontSize={{ base: '60px', md: '96px', lg: '128px' }}
          fontWeight="700"
          letterSpacing="0.02em"
          color="#2C2C2C"
          fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          瓦閒
        </MotionHeading>

        {/* English Subtitle */}
        <MotionText
          mt={6}
          fontSize="16px"
          letterSpacing="6.4px"
          color="#8B8B8B"
          fontWeight={300}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          WAURAMOON
        </MotionText>

        {/* Separator Line */}
        <MotionBox
          mt={12}
          mx="auto"
          w={24}
          h="1px"
          bgGradient="linear(to-r, transparent, #8B7355, transparent)"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 1 }}
        />

        {/* Descriptive Text */}
        <MotionText
          mt={12}
          fontSize="20px"
          color="#3A3A3A"
          letterSpacing="4px"
          lineHeight="tall"
          fontWeight={300}
          fontFamily="'Noto Serif TC', 'Noto Serif SC', serif"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          器以載道 · 花為心聲
        </MotionText>
        <MotionText
          mt={4}
          fontSize="sm"
          color="#8B7355"
          letterSpacing="0.1em"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          在瓦閒，尋一方靜謐
        </MotionText>
      </Box>

      {/* Scroll Indicator */}
      <Box
        position="absolute"
        bottom={12}
        left="50%"
        transform="translateX(-50%)"
      >
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <VStack spacing={3} alignItems="center">
            <Text fontSize="xs" letterSpacing="0.25em" color="#8B7355" fontWeight={400}>
              探索
            </Text>
            <Box as="span" color="#8B7355">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </Box>
          </VStack>
        </motion.div>
      </Box>

      {/* Decorative Corner */}
      <MotionBox
        position="absolute"
        bottom={20}
        right={{ base: 8, md: 20 }}
        opacity={0.25}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1.5, delay: 1.5 }}
      >
        <svg width="50" height="50" viewBox="0 0 60 60" fill="none">
          <path
            d="M0 60 L60 60 L60 0"
            stroke="#8B7355"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </MotionBox>
    </Box>
  );
};
