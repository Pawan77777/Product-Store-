import { toaster } from "@/components/ui/toaster";
import { useProductStore } from "@/store/product";
import {
  Container,
  Heading,
  VStack,
  Box,
  Button,
  Input
} from "@chakra-ui/react";
import React, { useState } from "react";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const addProduct = useProductStore();
  const handleAddProduct = async () => {
    console.log("New Product:", newProduct);

    const response=await addProduct.createProduct(newProduct);
    if(response && response.success===false){
        toaster.create({
            title: "Error",
            description: response.message || "Failed to create product",
            status: "error",
            duration: 5000,
            isClosable: true,
          });
    } else {
        toaster.create({
            title: "Success",
            description: "Product created successfully",
            status: "success",
            duration: 5000,
            isClosable: true,
          });
        setNewProduct({
            name:"",
            price:"",
            image:""
        })
    }
  };

  return (
    <Container maxW="container.sm">
      <VStack spacing={8}>
        <Heading size="2xl">Create New Product</Heading>

        <Box
          w="full"
          bg={{ base: "white", _dark: "gray.800" }}
          p={6}
          rounded="lg"
          shadow="md"
        >
          <VStack spacing={4}>
            <Input
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />

            <Input
              placeholder="Product Price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />

            <Input
              placeholder="Product Image URL"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
            />

            <Button colorScheme="blue" w="full" onClick={handleAddProduct}>
              Create Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default CreatePage;
