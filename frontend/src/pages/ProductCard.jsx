import {
  Box,
  Button,
  HStack,
  Input,
  Image,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import { useProductStore } from "@/store/product";

const ProductCard = ({ product }) => {
  const { deleteProduct, updateProduct } = useProductStore();

  const [isEditing, setIsEditing] = useState(false);
  const [updatedProduct, setUpdatedProduct] = useState({
    name: product.name,
    price: product.price,
    image: product.image,
  });

  const handleUpdate = async () => {
    const res = await updateProduct(product._id, updatedProduct);
    if (res.success) setIsEditing(false);
  };

  return (
    <Box
        shadow="lg"
  borderWidth="1px"
  rounded="lg"
  overflow="hidden"
  transition="all 0.2s ease"
  cursor="pointer"
  _hover={{
    transform: "translateY(-6px)",
    boxShadow: "2xl",
  }}
  _active={{
    transform: "translateY(-10px) scale(1.01)",
    boxShadow: "dark-lg",
  }}
    >
      <Image
        src={product.image}
        alt={product.name}
        h="200px"
        w="100%"
        objectFit="cover"
      />

      <Box p={6}>
        {isEditing ? (
          <VStack spacing={3}>
            <Input
              value={updatedProduct.name}
              onChange={(e) =>
                setUpdatedProduct({ ...updatedProduct, name: e.target.value })
              }
            />
            <Input
              value={updatedProduct.price}
              onChange={(e) =>
                setUpdatedProduct({ ...updatedProduct, price: e.target.value })
              }
            />
            <Input
              value={updatedProduct.image}
              onChange={(e) =>
                setUpdatedProduct({ ...updatedProduct, image: e.target.value })
              }
            />

            <HStack w="full">
              <Button colorScheme="green" onClick={handleUpdate}>
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
            </HStack>
          </VStack>
        ) : (
          <>
            <Box fontWeight="bold" fontSize="xl">
              {product.name}
            </Box>
            <Box color="gray.600" fontSize="lg">
              ${product.price}
            </Box>

            <HStack mt={4}>
              <Button
                colorScheme="blue"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </Button>
              <Button
                colorScheme="red"
                onClick={() => deleteProduct(product._id)}
              >
                Delete
              </Button>
            </HStack>
          </>
        )}
      </Box>
    </Box>
  );
};

export default ProductCard;