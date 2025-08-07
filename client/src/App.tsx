import { AddIcon, DeleteIcon, EditIcon, ViewIcon } from "@chakra-ui/icons";
import "./App.css";
import {
  TableContainer,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Box,
  Flex,
  Heading,
  Button,
  HStack,
  Avatar,
  Text,
  useDisclosure,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverCloseButton,
  PopoverHeader,
  PopoverBody,
  PopoverFooter,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { BASE_URL } from "./constant";
import { useEffect, useState } from "react";
import type { Product } from "./types/product";
import ProductSkeleton from "./components/ProductSkeleton";
import ProductForm from "./components/ProductForm";
import { view } from "framer-motion/client";
import ProductView from "./components/ProductView";

function App() {
  const { isOpen, onClose, onOpen } = useDisclosure();

  const {
    isOpen: viewDialogOpen,
    onClose: viewDialogClose,
    onOpen: onViewDialogOpen,
  } = useDisclosure();

  const [currentData, setCurrentData] = useState<Product>();

  const [data, setData] = useState<Product[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const toast = useToast();

  useEffect(() => fetchproducts(), []);

  const fetchproducts = () => {
    setIsLoading(true);
    axios
      .get(BASE_URL + "product")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const getProduct = (id: number) => {
    setIsLoading(true);
    axios
      .get<Product>(BASE_URL + "product/" + id)
      .then((res) => {
        setCurrentData(res.data);
        onOpen();
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleAdd = () => {
    setCurrentData({} as Product);
    onOpen();
  };

  const handleDelete = (id: number) => {
    axios
      .delete(BASE_URL + "product/" + id)
      .then(() => {
        toast({
          title: "Product deleted.",
          description: "Your product has been deleted successfully.",
          isClosable: true,
          duration: 1000,
        });
        fetchproducts();
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  if (isLoading) {
    return <ProductSkeleton />;
  }

  const handleView = (id: number) => {
    axios
      .get<Product>(BASE_URL + "product/" + id)
      .then((res) => {
        setCurrentData(res.data);
        onViewDialogOpen();
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
      });
  };

  return (
    <>
      <Box shadow={"md"} rounded={"md"} m={32}>
        <Flex
          px="5"
          justifyContent={"space-between"}
          mb={5}
          alignItems="center"
        >
          <Heading>Product List</Heading>
          <Button
            colorScheme="blue"
            leftIcon={<AddIcon />}
            onClick={() => handleAdd()}
          >
            Add Product
          </Button>
        </Flex>
        <TableContainer>
          <Table variant="striped">
            <Thead>
              <Tr>
                <Th>ID</Th>
                <Th>Name</Th>
                <Th>Description</Th>
                <Th>Is In Store?</Th>
                <Th isNumeric>Price</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data.map((product) => (
                <Tr key={product.id}>
                  <Td>{product.id}</Td>
                  <Td>
                    <HStack>
                      <Avatar size="sm" name={product.name} />
                      <Text>{product.name}</Text>
                    </HStack>
                  </Td>
                  <Td>{product.description}</Td>
                  <Td>
                    <Text>{product.inStore ? "Yes" : "No"}</Text>
                  </Td>
                  <Td isNumeric>${product.price.toFixed(2)}</Td>
                  <Td>
                    <HStack gap={5}>
                      <EditIcon
                        boxSize={22}
                        color="blue"
                        onClick={() => getProduct(product.id)}
                      />
                      <Popover>
                        <PopoverTrigger>
                          <DeleteIcon boxSize={22} color="red" />
                        </PopoverTrigger>
                        <PopoverContent>
                          <PopoverArrow />
                          <PopoverCloseButton />
                          <PopoverHeader>Confirmation!</PopoverHeader>
                          <PopoverBody>
                            Are you sure to delete this product?
                          </PopoverBody>
                          <PopoverFooter>
                            <Button
                              colorScheme="red"
                              float="right"
                              onClick={() => handleDelete(product.id)}
                            >
                              Delete
                            </Button>
                          </PopoverFooter>
                        </PopoverContent>
                      </Popover>
                      <ViewIcon
                        boxSize={22}
                        color="green"
                        onClick={() => handleView(product.id)}
                      />
                    </HStack>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
        {data.length === 0 && (
          <Box p={5} textAlign="center">
            <Heading size="md">No products found</Heading>
          </Box>
        )}

        {isOpen && (
          <ProductForm
            currentData={currentData}
            isOpen={isOpen}
            onClose={onClose}
            fetchProduct={fetchproducts}
          />
        )}

        {viewDialogOpen && (
          <ProductView
            isOpen={viewDialogOpen}
            onClose={viewDialogClose}
            currentData={currentData}
          />
        )}
      </Box>
    </>
  );
}

export default App;
