import { Box, Button, Flex, FormControl, FormLabel, Stack, Switch, Text, chakra } from '@chakra-ui/react';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';

const CategoyInfo: FC = () => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control, setValue, watch } = useFormContext();
  const image = watch('image');
  const bannerImage = watch('banner_image');
  const [hide, setHide] = useState(false);

  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormControl display="flex" alignItems="left" mb="15px">
            <FormLabel htmlFor="hide" mb="0">
              Hide
            </FormLabel>
            <Switch
              id="hide"
              onChange={(): void => {
                setHide(!hide);
                setValue('watchHide', !hide);
              }}
              isChecked={hide}
              size="lg"
            />
          </FormControl>
          <FormContainer label="Image">
            <chakra.input type="file" id="image" d="none" onChange={(e): void => setValue('image', e.target.files)} />
            <chakra.label htmlFor="image">
              <Flex>
                <Box
                  px={3}
                  py={1}
                  placeContent="center"
                  cursor="pointer"
                  bg="white"
                  color="black"
                  fontSize="14px"
                  transition="0.2s ease-in"
                  borderRadius="0.5rem"
                >
                  {(image && <Text ml={2}>{image[0]?.name}</Text>) ?? 'Upload image'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>
          <FormContainer label="Banner Image">
            <chakra.input
              type="file"
              id="banner_image"
              d="none"
              onChange={(e): void => setValue('banner_image', e.target.files)}
            />
            <chakra.label htmlFor="banner_image">
              <Flex>
                <Box
                  px={3}
                  py={1}
                  placeContent="center"
                  cursor="pointer"
                  bg="white"
                  color="black"
                  fontSize="14px"
                  transition="0.2s ease-in"
                  borderRadius="0.5rem"
                >
                  {(bannerImage && <Text ml={2}>{bannerImage[0]?.name}</Text>) ?? 'Upload banner image'}
                </Box>
              </Flex>
            </chakra.label>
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
          Save Category
        </Button>
      </Stack>
    </Box>
  );
};

export default CategoyInfo;
