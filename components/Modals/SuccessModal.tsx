import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalOverlay, Text } from '@chakra-ui/react';
import useSuccessModal from '@store/useSuccessModal';
import { FC } from 'react';

const SuccessModal: FC = () => {
  const { visible, setVisible, content } = useSuccessModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
    content: e.content,
  }));
  return (
    <>
      <Modal isOpen={visible} onClose={(): void => setVisible(false)} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent bg="gray.700" color="white">
          <ModalBody mb="3rem">
            <Text fontSize="18px" fontWeight={700} mt="0.5rem">
              {content}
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

export default SuccessModal;
