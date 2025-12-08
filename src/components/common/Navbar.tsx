import { Box, Flex, Text, Container } from '@chakra-ui/react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLocale } from '@src/context/LocaleContext';

export const Navbar = () => {
  const { locale, setLocale, isEnglish } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const switchLocale = (newLocale: 'zh-CN' | 'en') => {
    setLocale(newLocale);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: '關於瓦閒', href: '#about' },
    { label: '器物', href: '#products' },
    { label: '花植', href: '#plants' },
    { label: '養護服務', href: '#services' },
    { label: '主理人', href: '#founder' },
  ];

  return (
    <>
    <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={50}
      bg={scrolled ? 'rgba(250, 248, 245, 0.95)' : 'transparent'}
      backdropFilter={scrolled ? 'blur(10px)' : 'none'}
      transition="all 0.4s ease"
      borderBottom={scrolled ? '1px solid' : 'none'}
      borderColor="rgba(139, 115, 85, 0.1)"
    >
      <Container maxW="7xl" px={{ base: 6, lg: 12 }}>
        <Flex h={{ base: 16, md: 20 }} alignItems="center" justifyContent="space-between">
          {/* Logo */}
          <Link href="/">
            <Flex alignItems="center" gap={3} position="relative" cursor="pointer">
              <Text
                fontSize={{ base: '2xl', md: '3xl' }}
                fontWeight="bold"
                letterSpacing="0.25em"
                color="#2C2C2C"
                fontFamily="serif"
              >
                瓦閒
              </Text>
              <Box
                position="absolute"
                bottom="-2px"
                left={0}
                right={0}
                h="1px"
                bgGradient="linear(to-r, transparent, #8B7355, transparent)"
                opacity={0.4}
              />
            </Flex>
          </Link>

          {/* Navigation Links */}
          <Flex gap={8} display={{ base: 'none', lg: 'flex' }}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Box position="relative" role="group" cursor="pointer">
                  <Text
                    fontSize="14px"
                    letterSpacing="2.1px"
                    color="#6B6B6B"
                    fontWeight={400}
                    transition="color 0.3s"
                    _groupHover={{ color: '#2C2C2C' }}
                  >
                    {item.label}
                  </Text>
                  <Box
                    position="absolute"
                    bottom="-4px"
                    left={0}
                    w={0}
                    h="1px"
                    bg="#8B7355"
                    transition="width 0.3s ease"
                    _groupHover={{ w: '100%' }}
                  />
                </Box>
              </Link>
            ))}
          </Flex>

          {/* Language Selector & Menu */}
          <Flex alignItems="center" gap={4}>
            <Flex
              alignItems="center"
              gap={2}
              fontSize="xs"
              letterSpacing="0.1em"
              color="#8B8B8B"
              display={{ base: 'none', md: 'flex' }}
            >
              <Text
                as="button"
                transition="color 0.3s"
                color={isEnglish ? '#2C2C2C' : undefined}
                fontWeight={isEnglish ? 500 : 400}
                _hover={{ color: '#2C2C2C' }}
                onClick={() => switchLocale('en')}
              >
                En
              </Text>
              <Text color="#D4C4B5">|</Text>
              <Text
                as="button"
                transition="color 0.3s"
                _hover={{ color: '#2C2C2C' }}
                onClick={() => switchLocale('zh-CN')}
              >
                简体
              </Text>
              <Text color="#D4C4B5">|</Text>
              <Text
                as="button"
                color={!isEnglish ? '#2C2C2C' : undefined}
                fontWeight={!isEnglish ? 500 : 400}
                transition="color 0.3s"
                onClick={() => switchLocale('zh-CN')}
              >
                繁體
              </Text>
            </Flex>
            <Box
              as="button"
              p={2}
              display={{ base: 'block', lg: 'none' }}
              color="#2C2C2C"
              onClick={() => setIsMenuOpen(true)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </Box>
          </Flex>
        </Flex>
      </Container>
    </Box>

    {/* Mobile Menu Overlay */}
    {isMenuOpen && (
      <Box
        position="fixed"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bg="rgba(0, 0, 0, 0.3)"
        zIndex={100}
        onClick={() => setIsMenuOpen(false)}
      />
    )}

    {/* Mobile Menu Drawer */}
    <Box
      position="fixed"
      top={0}
      right={0}
      bottom={0}
      w="280px"
      bg="#FAF8F5"
      zIndex={101}
      transform={isMenuOpen ? 'translateX(0)' : 'translateX(100%)'}
      transition="transform 0.3s ease-in-out"
      boxShadow={isMenuOpen ? '-4px 0 20px rgba(0, 0, 0, 0.1)' : 'none'}
    >
      {/* Close Button */}
      <Flex p={6} justifyContent="flex-end">
        <Box
          as="button"
          p={2}
          onClick={() => setIsMenuOpen(false)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2C2C2C"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </Box>
      </Flex>

      {/* Menu Items */}
      <Flex direction="column" alignItems="center" gap={8} pt={8}>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Text
              fontSize="lg"
              letterSpacing="0.2em"
              color="#2C2C2C"
              fontWeight={400}
              onClick={() => setIsMenuOpen(false)}
              cursor="pointer"
              _hover={{ color: '#8B7355' }}
              transition="color 0.3s"
            >
              {item.label}
            </Text>
          </Link>
        ))}
      </Flex>

      {/* Language Selector */}
      <Flex justifyContent="center" gap={4} pt={12} fontSize="sm" color="#8B8B8B">
        <Text
          as="button"
          color={isEnglish ? '#2C2C2C' : undefined}
          fontWeight={isEnglish ? 500 : 400}
          _hover={{ color: '#2C2C2C' }}
          onClick={() => { switchLocale('en'); setIsMenuOpen(false); }}
        >
          En
        </Text>
        <Text color="#D4C4B5">|</Text>
        <Text
          as="button"
          _hover={{ color: '#2C2C2C' }}
          onClick={() => { switchLocale('zh-CN'); setIsMenuOpen(false); }}
        >
          简体
        </Text>
        <Text color="#D4C4B5">|</Text>
        <Text
          as="button"
          color={!isEnglish ? '#2C2C2C' : undefined}
          fontWeight={!isEnglish ? 500 : 400}
          onClick={() => { switchLocale('zh-CN'); setIsMenuOpen(false); }}
        >
          繁體
        </Text>
      </Flex>
    </Box>
  </>
  );
};
