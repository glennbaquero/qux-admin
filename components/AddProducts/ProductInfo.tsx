import { Box, Button, Checkbox, Image, Menu, MenuButton, MenuItem, MenuList, Stack, Textarea } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { quxProductTypes } from 'constants/mockData';
import { FC, ReactElement, useEffect, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const ProductInfo: FC<{ data?: any }> = ({}) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  const [type, setType] = useState<any | null>(null);
  const [category, setCategory] = useState<any | null>(null);

  useEffect(() => {
    setCategory('');
  }, [type]);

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
          <Controller
            control={control}
            name="type"
            rules={{ required: 'Type is required' }}
            render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
              <FormContainer label="Type" errorMessage={error?.message ?? ''}>
                <Menu>
                  <MenuButton
                    as={Button}
                    w="15.5rem"
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {value?.name}
                  </MenuButton>
                  <MenuList color="black">
                    {quxProductTypes.map((type) => (
                      <>
                        <MenuItem
                          _hover={{ bg: 'blue.200', color: 'white' }}
                          onClick={(): void => onChange(type, setType(type))}
                        >
                          {type.name}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              </FormContainer>
            )}
          />
          {type ? (
            <Controller
              control={control}
              name="category"
              rules={{ required: 'Category is required' }}
              render={({ field: { onChange }, fieldState: { error } }): ReactElement => (
                <FormContainer label="Category" errorMessage={error?.message ?? ''}>
                  <Menu>
                    <MenuButton
                      as={Button}
                      w="15.5rem"
                      variant="transparent"
                      rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                    >
                      {category?.name}
                    </MenuButton>
                    <MenuList color="black">
                      {type?.categories.map((category) => (
                        <>
                          <MenuItem
                            _hover={{ bg: 'blue.200', color: 'white' }}
                            onClick={(): void => onChange(category, setCategory(category))}
                          >
                            {category.name}
                          </MenuItem>
                        </>
                      ))}
                    </MenuList>
                  </Menu>
                </FormContainer>
              )}
            />
          ) : null}
          {type?.has_weight ? (
            <FormContainer label="Weight">
              <Controller
                control={control}
                name="weight"
                render={({ field: { onChange, onBlur, value } }): ReactElement => (
                  <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
                )}
              />
            </FormContainer>
          ) : null}

          {type?.has_shipping_fee ? (
            <FormContainer label="Shipping Fee">
              <Controller
                control={control}
                name="shipping_fixed"
                render={({ field: { onChange, onBlur, value } }): ReactElement => (
                  <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
                )}
              />
            </FormContainer>
          ) : null}
          {type?.recurring ? (
            <>
              <FormContainer label="Recurring Monthly">
                <Controller
                  control={control}
                  name="recurring_monthly"
                  render={({ field: { onChange, value } }): ReactElement => (
                    <Box my="0.45rem">
                      <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                    </Box>
                  )}
                />
              </FormContainer>
              <FormContainer label="Recurring Yearly">
                <Controller
                  control={control}
                  name="recurring_yearly"
                  render={({ field: { onChange, value } }): ReactElement => (
                    <Box my="0.45rem">
                      <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                    </Box>
                  )}
                />
              </FormContainer>
            </>
          ) : null}
          <FormContainer label="Description">
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <Textarea value={value} onChange={onChange} onBlur={onBlur} background="white" color="black" />
              )}
            />
          </FormContainer>
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('products')}>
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
            Save Product
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProductInfo;
