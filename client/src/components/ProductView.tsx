import {
  Button,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  Text,
  DrawerFooter,
  HStack,
  Avatar,
  Heading,
  VStack,
} from "@chakra-ui/react";
import type { Product } from "../types/product";

type viewDetailProps = {
  isOpen: boolean;
  onClose: () => void;
  currentData: Product;
};

const ProductView = ({ isOpen, onClose, currentData }: viewDetailProps) => {
  return (
    <>
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Product details</DrawerHeader>

          <DrawerBody>
            <HStack>
              <Avatar name={currentData.name} size="lg" />
              <VStack align="self-start">
                <Heading fontSize={"16"}>{currentData.name}</Heading>
                <Heading fontSize={"20"}>${currentData.price}</Heading>
                <Text>{currentData.description}</Text>
              </VStack>
            </HStack>
          </DrawerBody>

          <DrawerFooter>
            <Button variant="outline" mr={3} onClick={onClose}>
              Close
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default ProductView;
