import { Box, Button, Stack } from '@chakra-ui/react';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';

const WordpressEncryptedPageInfo: FC<{ data?: any }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Page ID">
            <Controller
              control={control}
              name="page_id"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.page_id} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Website URL">
            <Controller
              control={control}
              name="main_url"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.main_url} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Password">
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.password} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
        </Box>
      </Stack>
      <Stack m="30px" direction="row" justifyContent="flex-end">
        <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-store-categories')}>
          Cancel
        </Button>
        <Button
          borderRadius="5px"
          variant="success"
          // onClick={(): void => {
          //   setTitleAndContent(`Update user Info`, `Are you sure you want to update the user's information`);
          //   setVisible(true);
          // }}
          type="submit"
        >
          Save Page
        </Button>
      </Stack>
    </Box>
  );
};

export default WordpressEncryptedPageInfo;
