import { Box, Button, Checkbox, Flex, Stack, Text, chakra } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { FC, ReactElement, useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const SKUInfo: FC<{ data?: any; channel?: any; setChannel; packageDeal?: any; setPackageDeal?: any }> = ({
  data,
  channel,
  setChannel,
  packageDeal,
  setPackageDeal,
}) => {
  const { control, watch, setValue } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const product = JSON.parse(localStorage.getItem('product') || '{}');
  const channelImage = watch('channel_image');

  useEffect(() => {
    setTimeout(() => {
      setChannel(data?.channels);
    }, 500);
  }, channel);

  const removeChannel = (index): void => {
    const temp = [...channel];
    temp.splice(index, 1);

    setChannel(temp);
  };

  const addNewChannel = (): void => {
    setChannel((data) => [...data, { name: '', image: '' }]);
  };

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
          <FormContainer label="SKU">
            <Controller
              control={control}
              name="sku"
              render={({ field: { onChange, onBlur } }): ReactElement => (
                <TextField type="text" value={data?.sku} onChange={onChange} onBlur={onBlur} isDisabled />
              )}
            />
          </FormContainer>
          <FormContainer label="Show Image">
            <Controller
              control={control}
              name="image_visible"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={value ?? data?.show_image}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>

          {product?.type === 'Digital' ? (
            <>
              <FormContainer label="Package Deal">
                <Controller
                  control={control}
                  name="package_deal"
                  render={({ field: { value } }): ReactElement => (
                    <Box my="0.45rem">
                      <Checkbox
                        isChecked={packageDeal}
                        value={value}
                        onChange={(): void => setPackageDeal(!packageDeal)}
                        colorScheme="green"
                      />
                    </Box>
                  )}
                />
              </FormContainer>
              {packageDeal ? (
                <>
                  <FormContainer label="Monthly Package Deal Price (one time payment)">
                    <Controller
                      control={control}
                      name="package_deal_price_month"
                      render={({ field: { onChange, onBlur, value } }): ReactElement => (
                        <TextField
                          type="text"
                          value={value ?? data?.package_deal_price_month}
                          onChange={onChange}
                          onBlur={onBlur}
                        />
                      )}
                    />
                  </FormContainer>
                </>
              ) : (
                ''
              )}
              <FormContainer label="Monthly Price">
                <Controller
                  control={control}
                  name="monthly_price"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.monthly_price} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
              {packageDeal ? (
                <>
                  <FormContainer label="Yearly Package Deal Price (one time payment)">
                    <Controller
                      control={control}
                      name="package_deal_price_year"
                      render={({ field: { onChange, onBlur, value } }): ReactElement => (
                        <TextField
                          type="text"
                          value={value ?? data?.package_deal_price_year}
                          onChange={onChange}
                          onBlur={onBlur}
                        />
                      )}
                    />
                  </FormContainer>
                </>
              ) : (
                ''
              )}
              <FormContainer label="Yearly Price">
                <Controller
                  control={control}
                  name="yearly_price"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.yearly_price} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
              <FormContainer label="Optional">
                <Controller
                  control={control}
                  name="is_option"
                  render={({ field: { onChange, value } }): ReactElement => (
                    <Box my="0.45rem">
                      <Checkbox
                        isChecked={value ?? data?.is_option}
                        value={value}
                        onChange={onChange}
                        colorScheme="green"
                      />
                    </Box>
                  )}
                />
              </FormContainer>
              <FormContainer label="Default">
                <Controller
                  control={control}
                  name="default"
                  render={({ field: { onChange, value } }): ReactElement => (
                    <Box my="0.45rem">
                      <Checkbox
                        isChecked={value ?? data?.default}
                        value={value}
                        onChange={onChange}
                        colorScheme="green"
                      />
                    </Box>
                  )}
                />
              </FormContainer>
              {channel?.map((content, index) => {
                return (
                  <>
                    <FormContainer label="Channel Name">
                      <Controller
                        control={control}
                        name={'channel_name[' + index + ']'}
                        render={({ field: { onChange, onBlur, value } }): ReactElement => (
                          <TextField type="text" value={value ?? content?.name} onChange={onChange} onBlur={onBlur} />
                        )}
                      />
                    </FormContainer>

                    <FormContainer label=" Channel Image">
                      <chakra.input
                        name={'channel_image[' + index + ']'}
                        type="file"
                        id={'channel_image[' + index + ']'}
                        d="none"
                        onChange={(e): void => {
                          setValue('channel_image', e.target.files);
                          content.image = e.target.files ? e.target.files[0] : null;
                        }}
                      />
                      <chakra.label htmlFor={'channel_image[' + index + ']'}>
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
                            Upload File
                          </Box>
                          {channelImage && <Text ml={2}>{content.image?.name}</Text>}
                        </Flex>
                      </chakra.label>
                      {index > 0 ? (
                        <>
                          <Button
                            borderRadius="5px"
                            variant="danger"
                            type="button"
                            width="auto"
                            onClick={(): void => {
                              removeChannel(index);
                            }}
                          >
                            x
                          </Button>
                        </>
                      ) : null}
                    </FormContainer>
                  </>
                );
              })}
              <Button borderRadius="5px" variant="success" type="button" width="auto" onClick={addNewChannel}>
                Add new channel
              </Button>{' '}
            </>
          ) : (
            <>
              <FormContainer label="Price">
                <Controller
                  control={control}
                  name="price"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.price} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
              <FormContainer label="Stocks">
                <Controller
                  control={control}
                  name="stocks"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value ?? data?.stocks} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>
            </>
          )}
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('edit-product')}>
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
            Update SKU
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default SKUInfo;
