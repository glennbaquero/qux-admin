import { Box, Button, Stack } from '@chakra-ui/react';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';

const BillerInfo: FC<{ data?: any }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  const setTempId = useById((e) => e.setId);
  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
        </Box>
      </Stack>
      <Stack m="30px" direction="row" justifyContent="flex-end">
        <Button
          borderRadius="5px"
          variant="transparent"
          onClick={(): void => {
            setCurrentNav('edit-biller-category');
            setTempId(data?.type_id);
          }}
        >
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
          Update Biller Info
        </Button>
      </Stack>
    </Box>
  );
};

export default BillerInfo;
