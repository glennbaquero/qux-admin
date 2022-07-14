import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import useUnbanModal from '@store/useUnbanModal';
import { FC } from 'react';

const UnbanTheAccountModal: FC = () => {
  const { visible, setVisible } = useUnbanModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
  }));
  return (
    <>
      <Modal isOpen={visible} onClose={(): void => setVisible(false)} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent bg="gray.700" color="white">
          <ModalHeader fontSize="24px" fontWeight={700} lineHeight="10px" mt="1rem">
            Unban an account
          </ModalHeader>
          <ModalBody mb="3rem">
            <Text fontSize="18px" fontWeight={700} lineHeight="10px" mt="0.5rem">
              Are you sure you want to unban an account?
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

export default UnbanTheAccountModal;
