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
  Badge,
  Skeleton,
  SkeletonCircle,
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";

const ProductSkeleton = () => {
  return (
    <Box shadow={"md"} rounded={"md"} m={32}>
      <Flex px="5" justifyContent={"space-between"} mb={5} alignItems="center">
        <Heading fontSize={20}>
          <Skeleton>Product List</Skeleton>
        </Heading>
        <Button colorScheme="blue" leftIcon={<AddIcon />}>
          <Skeleton>Add Product</Skeleton>
        </Button>
      </Flex>
      <TableContainer>
        <Table variant="striped">
          <Thead>
            <Tr>
              <Th>
                <Skeleton>ID</Skeleton>
              </Th>
              <Th>
                <Skeleton>Name</Skeleton>
              </Th>
              <Th>
                <Skeleton>Description</Skeleton>
              </Th>
              <Th>
                <Skeleton>Is In Store?</Skeleton>
              </Th>
              <Th isNumeric>
                <Skeleton>Price</Skeleton>
              </Th>
              <Th>
                <Skeleton>Actions</Skeleton>
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {Array.from({ length: 5 }).map((_, index) => (
              <Tr key={index}>
                <Td>
                  <Skeleton>01</Skeleton>
                </Td>
                <Td>
                  <HStack>
                    <SkeletonCircle>AD</SkeletonCircle>
                    <Skeleton>Name</Skeleton>
                  </HStack>
                </Td>
                <Td>
                  <Skeleton>Description</Skeleton>
                </Td>
                <Td>
                  <Badge>
                    <Skeleton>Yes</Skeleton>
                  </Badge>
                </Td>
                <Td isNumeric>
                  <Skeleton>123</Skeleton>
                </Td>
                <Td>
                  <HStack>
                    <SkeletonCircle>1</SkeletonCircle>
                    <SkeletonCircle>2</SkeletonCircle>
                    <SkeletonCircle>3</SkeletonCircle>
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ProductSkeleton;
