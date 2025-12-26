import {
  Button,
  Container,
  Flex,
  HStack,
  Text,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { CiSquarePlus } from "react-icons/ci";
import { useColorMode } from "@/components/ui/color-mode";

const Navbar = () => {
    const { colorMode, toggleColorMode } = useColorMode();
    // const toggleColorMode = () => {
    //     setColorMode(colorMode === "light" ? "dark" : "light");
    // };
  return (
    <Container maxW="1140px" px={4}>
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDir={{ base: "column", sm: "row" }}
      >
        <Text
          fontSize={{ base: "22px", sm: "28px" }}
          fontWeight="bold"
          textTransform="uppercase"
          bgGradient="linear(to-r, cyan.400, blue.500)"
          bgClip="text"
        >
          <ChakraLink as={RouterLink} to="/" _hover={{ textDecoration: "none" }}>
            Product Store 🛒
          </ChakraLink>
        </Text>

        <HStack spacing={2} alignItems={"center"}>
          <Button as={RouterLink} to="/create">
            <CiSquarePlus size={22} />
          </Button>
          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? "🌙" : "☀️"}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
