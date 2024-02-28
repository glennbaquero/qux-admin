import { Box, Button, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import useById from '@store/useById';
import axios from 'axios';
import { options } from 'constants/api';
import { ratings } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import Image from 'next/image';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { toast } from 'utils/toast';

const RatingInfo: FC<{ data?: any }> = ({ data }) => {
  const { control } = useFormContext();

  const [rating, setRating] = useState(data?.rating_name);
  const merchantId = useById((e) => e.id);

  const updateRating = (rating_id): void => {
    axios.patch(
      `${STAGING_URL}/admin/store/${merchantId}/update`,
      { status: data?.status, enable_bonus: data?.has_bonus, rating_id: rating_id },
      options
    ),
      {
        onSuccess: (): void => {
          toast(`Successfully rating update`);
          // setCurrentNav('all-store-categories');
        },
        onError: ({ response }: any): void => {
          toast(response?.data?.message, { status: 'error' });
        },
      };
  };

  return (
    <Box bg="gray.600" w="442px" h="180px" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Suggested Change:
          </Text>
          <Controller
            control={control}
            name="rating_id"
            rules={{ required: 'Rating is required' }}
            render={({ field: {}, fieldState: { error } }): ReactElement => (
              <FormContainer label="Rating" errorMessage={error?.message ?? ''}>
                <Menu>
                  <MenuButton
                    as={Button}
                    w="15.5rem"
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {rating ?? data?.rating_name}
                  </MenuButton>
                  <MenuList color="black">
                    {ratings.map((rating) => (
                      <>
                        <MenuItem
                          _hover={{ bg: 'blue.200', color: 'white' }}
                          onClick={(): void => {
                            setRating(rating.name);
                            updateRating(rating.key);
                          }}
                        >
                          {rating.name}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              </FormContainer>
            )}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default RatingInfo;
