import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, ModalOverlay } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer/FormContainer';
import TextField from '@components/TextField/TextField';
import useForgotPasswordModal from '@store/useForgotPasswordModal';
import axios from 'axios';
import { options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { useMutation } from 'react-query';
import { toast } from 'utils/toast';

const ForgotPasswordModal: FC<{ loading?: boolean }> = ({ loading }) => {
  const { visible, setVisible } = useForgotPasswordModal((e) => ({
    visible: e.visible,
    setVisible: e.setVisible,
  }));
  const [email, setEmail] = useState<string>();

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/forgot-password?email=${email}`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setVisible(false);
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  return (
    <>
      <Modal isOpen={visible} onClose={(): void => setVisible(false)} isCentered closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent bg="gray.700" color="white">
          <ModalHeader fontSize="24px" fontWeight={700} lineHeight="10px" mt="1rem">
            Forgot Password
          </ModalHeader>
          <ModalBody mt="30px">
            <FormContainer label="Email Address">
              <TextField onChange={(e): void => setEmail(e.target.value)} id="email" name="email" type="email" />
            </FormContainer>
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
              Submit
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ForgotPasswordModal;
