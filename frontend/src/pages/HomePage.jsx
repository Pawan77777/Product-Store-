import { useProductStore } from '@/store/product';
import { Container, Heading, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard';

const HomePage = () => {
  const {fetchProducts,products}= useProductStore();
  useEffect(() => {
     fetchProducts();
    console.log("Products fetched");
  }, [fetchProducts]);
  console.log("products in homepage :",products);
  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={8}>
        <Heading size="3xl">Current Products</Heading>
        
        <SimpleGrid
          columns={{ base: 1, md: 2, lg: 3 }}
          spacing={10}
          width={"full"}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </SimpleGrid>
        {products.length===0 ? (
          <Text fontSize="xl" color="gray.600">
            No products found.😢{" "}
            <Link to={"/create"}>
              <Text as="span" color="blue.100" _hover={{ textDecoration: "underline" }}>
                Create a new product
              </Text>
            </Link>
          </Text>
        ) : null}
      </VStack>
    </Container>
  )
}

export default HomePage