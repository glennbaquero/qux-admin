import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import useUpdateUserInfoModal from '@store/useUpdateUserInfoModal';
import { FC } from 'react';

const UpdateUserInfoModal: FC = () => {
  const { visible, setVisible } = useUpdateUserInfoModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
  }));
  return (
    <>
      <Modal isOpen={visible} onClose={(): void => setVisible(false)} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent bg="gray.700" color="white">
          <ModalHeader fontSize="24px" fontWeight={700} lineHeight="10px" mt="1rem">
            Update user Info
          </ModalHeader>
          <ModalBody mb="3rem">
            <Text fontSize="18px" fontWeight={700} mt="0.5rem">
              Are you sure you want to update the user's information?
            </Text>
          </ModalBody>

          <ModalFooter>
            <Button
              bg="gray.600"
              _hover={{ bg: '#231F1F' }}
              mr={3}
              onClick={(): void => setVisible(false)}
              variant="semi-simple"
            >
              Cancel
            </Button>
            <Button bg="white" color="black" variant="simple">
              Apply
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UpdateUserInfoModal;
