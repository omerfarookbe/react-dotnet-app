import { Button, Switch, VStack, Text, useToast } from "@chakra-ui/react";
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
} from "@chakra-ui/react/modal";
import { useState } from "react";
import { BASE_URL } from "../constant";
import axios from "axios";
import type { Product } from "../types/product";

type ProductFormProps = {
  isOpen: boolean;
  onClose: () => void;
  fetchProduct: () => void;
  currentData?: Product;
};

const ProductForm = ({
  isOpen,
  onClose,
  fetchProduct,
  currentData,
}: ProductFormProps) => {
  const toast = useToast();

  const [product, setProduct] = useState({
    id: currentData?.id || 0,
    name: currentData?.name || "",
    description: currentData?.description || "",
    price: currentData?.price || 0,
    inStore: currentData?.inStore || false,
  });

  const onSave = () => {
    if (currentData?.id) {
      EditProduct();
    } else {
      AddProduct();
    }
  };

  const AddProduct = () => {
    axios
      .post(BASE_URL + "product", product)
      .then(() => {
        onClose();
        fetchProduct();
        toast({
          title: "Product saved.",
          description: "Your product has been saved successfully.",
          isClosable: true,
          duration: 1000,
        });
      })
      .catch((error) => {
        console.error("Error saving product:", error);
      });
  };

  const EditProduct = () => {
    axios
      .put(BASE_URL + "product/" + currentData?.id, product)
      .then(() => {
        onClose();
        fetchProduct();
        toast({
          title: "Product updated.",
          description: "Your product has been updated successfully.",
          isClosable: true,
          duration: 1000,
        });
      })
      .catch((error) => {
        console.error("Error updating product:", error);
      });
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader shadow={"sm"}>Add Product</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack gap={4} align="stretch">
              <input
                type="text"
                placeholder="Product Name"
                value={product.name}
                onChange={(e) =>
                  setProduct({ ...product, name: e.target.value })
                }
              />
              <textarea
                placeholder="Product Description"
                value={product.description}
                onChange={(e) =>
                  setProduct({ ...product, description: e.target.value })
                }
              ></textarea>
              <input
                type="number"
                placeholder="Product Price"
                value={product.price}
                onChange={(e) =>
                  setProduct({ ...product, price: Number(e.target.value) })
                }
              />
              <Text>Is In Store?</Text>
              <Switch
                isChecked={product.inStore}
                onChange={(e) =>
                  setProduct({ ...product, inStore: e.target.checked })
                }
              />
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Close
            </Button>
            <Button colorScheme="blue" onClick={onSave}>
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ProductForm;
