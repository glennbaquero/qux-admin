import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text } from '@chakra-ui/react';
import useNavigation from '@store/useNavigation';
import useUpdateModal from '@store/useUpdateModal';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC } from 'react';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

const UpdateModal: FC<{ loading?: boolean }> = ({ loading }) => {
  const { visible, setVisible, title, content, url, nav } = useUpdateModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
    title: e.title,
    content: e.content,
    url: e.url,
    nav: e.nav,
  }));
  const setCurrentNav = useNavigation((e) => e.setPage);

  const { mutate, isLoading } = useMutation((variable) => axios.patch(`${STAGING_URL}/${url}`, variable, options), {
    onSuccess: ({ data }) => {
      toast(`Successfully ${data.status.message}`);
      setCurrentNav(nav);
      setVisible(false);
    },
    onError: ({ response }: any) => {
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
              variant="semi-simple"
            >
              Cancel
            </Button>
            <Button
              bg="white"
              color="black"
              variant="simple"
              isLoading={loading || isLoading}
              type="submit"
              onClick={(): void => mutate()}
            >
              Apply
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UpdateModal;
