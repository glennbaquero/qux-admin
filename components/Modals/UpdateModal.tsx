import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import useUpdateModal from '@store/useUpdateModal';
import { FC } from 'react';

const UpdateModal: FC<{ loading?: boolean }> = ({ loading }) => {
  const { visible, setVisible, title, content } = useUpdateModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
    title: e.title,
    content: e.content,
  }));
  return (
    <>
      <Modal isOpen={visible} onClose={(): void => setVisible(false)} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent bg="gray.700" color="white">
          <ModalHeader fontSize="24px" fontWeight={700} lineHeight="10px" mt="1rem">
            {title}
          </ModalHeader>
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
              variant="semi-simple"
            >
              Cancel
            </Button>
            <Button bg="white" color="black" variant="simple" isLoading={loading} type="submit">
              Apply
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UpdateModal;
