import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import useBannedModal from '@store/useBannedModal';
import useSearch from '@store/useSearch';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

const BannedModal: FC = () => {
  const { visible, setVisible, title, content, url } = useBannedModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
    title: e.title,
    content: e.content,
    url: e.url,
  }));
  const setPage = useSearch((e) => e.setPage);

  const { mutate, isLoading } = useMutation(() => axios.get(`${STAGING_URL}/${url}`, options), {
    onSuccess: ({ data }) => {
      setVisible(false);
      setPage(1);
      toast(`Successfully ${data.status.message}`);
    },
    onError: ({ response }: any) => {
      setVisible(false);
      toast(response?.data?.message, { status: 'error' });
    },
  });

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
              fontSize="14px"
              fontWeight={500}
              lineHeight="1rem"
            >
              Cancel
            </Button>
            <Button
              bg="white"
              color="black"
              fontSize="14px"
              fontWeight={500}
              lineHeight="1rem"
              isLoading={isLoading}
              onClick={(): void => void mutate()}
            >
              Apply
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default BannedModal;
