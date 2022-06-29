import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import useDeleteAccountModal from '@store/useDeleteAccountModal';
import { FC } from 'react';

const DeleteAccountInfoModal: FC = () => {
  const { visible, setVisible } = useDeleteAccountModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
  }));
  return (
    <>
      <Modal isOpen={visible} onClose={(): void => setVisible(false)} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent bg="gray.700" color="white">
          <ModalHeader fontSize="24px" fontWeight={700} lineHeight="10px" mt="1rem">
            Delete account Info
          </ModalHeader>
          <ModalBody mb="3rem">
            <Text fontSize="18px" fontWeight={700} mt="0.5rem">
              Are you sure you want to delete the account information?
            </Text>
          </ModalBody>

          <ModalFooter>
            <Button
              bg="gray.600"
              _hover={{ bg: '#231F1F' }}
              mr={3}
              onClick={(): void => setVisible(false)}
              fontSize="14px"
              fontWeight={500}
              lineHeight="1rem"
            >
              Cancel
            </Button>
            <Button bg="white" color="black" fontSize="14px" fontWeight={500} lineHeight="1rem">
              Apply
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default DeleteAccountInfoModal;
