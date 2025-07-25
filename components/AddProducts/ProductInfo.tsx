import {
  Box,
  Button,
  Checkbox,
  Flex,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Stack,
  Text,
  chakra,
} from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { FETCH_UPSELL_SELECTIONS } from 'constants/api';
import { quxProductTypes, weightUnitTypes } from 'constants/mockData';
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import Multiselect from 'multiselect-react-dropdown';
import dynamic from 'next/dynamic';
import { FC, ReactElement, useEffect, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
const Editor = dynamic<EditorProps>(() => import('react-draft-wysiwyg').then((mod) => mod.Editor), { ssr: false });

const ProductInfo: FC<{ data?: any; channel?: any; setChannel; setEditorState }> = ({
  channel,
  setChannel,
  setEditorState,
}) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control, watch, setValue } = useFormContext();
  const upsellSelections = useQuery('fetchData', FETCH_UPSELL_SELECTIONS);

  const [type, setType] = useState<any | null>(null);
  const [category, setCategory] = useState<any | null>(null);
  const channelImage = watch('channel_image');

  const onEditorStateChange = (editorState): void => {
    setEditorState(draftToHtml(convertToRaw(editorState.getCurrentContent())));
  };

  const removeChannel = (index): void => {
    const temp = [...channel];
    temp.splice(index, 1);

    setChannel(temp);
  };

  const addNewChannel = (): void => {
    setChannel((data) => [...data, { name: '', image: '' }]);
  };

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

          <FormContainer label="Success checkout redirect">
            <Controller
              control={control}
              name="checkout_success_url"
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

          <FormContainer label="Upsell">
            <Controller
              control={control}
              name="upsell_ids"
              render={({ field: { onChange } }): ReactElement => {
                return (
                  <Multiselect
                    options={upsellSelections.data?.data}
                    style={{ color: 'black' }}
                    onSelect={onChange}
                    onRemove={onChange}
                    displayValue="name"
                  />
                );
              }}
            />
          </FormContainer>

          <FormContainer label="Visible">
            <Controller
              control={control}
              name="visible"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>
          <FormContainer label="Allow Gift Card Purchase">
            <Controller
              control={control}
              name="allow_gift_card_purchase"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>
          <FormContainer label="Show Image">
            <Controller
              control={control}
              name="image_visible"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>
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
            <>
              <FormContainer label="Weight">
                <Controller
                  control={control}
                  name="weight"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>

              <Controller
                control={control}
                name="weight_unit_type"
                rules={{ required: 'Weight Unit Type is required' }}
                render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
                  <FormContainer label="Weight Unit Type" errorMessage={error?.message ?? ''}>
                    <Menu>
                      <MenuButton
                        as={Button}
                        w="15.5rem"
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        {value}
                      </MenuButton>
                      <MenuList color="black">
                        {weightUnitTypes.map((type) => (
                          <>
                            <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(type)}>
                              {type}
                            </MenuItem>
                          </>
                        ))}
                      </MenuList>
                    </Menu>
                  </FormContainer>
                )}
              />
            </>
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
              <FormContainer label="Show Channel Image">
                <Controller
                  control={control}
                  name="channel_image_visible"
                  render={({ field: { onChange, value } }): ReactElement => (
                    <Box my="0.45rem">
                      <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                    </Box>
                  )}
                />
              </FormContainer>
            </>
          ) : null}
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
          {/* <FormContainer label="Description">
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <Textarea value={value} onChange={onChange} onBlur={onBlur} background="white" color="black" />
              )}
            />
          </FormContainer> */}

          <FormContainer label="Description Header">
            <Controller
              control={control}
              name="description_header"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>
          <FormContainer label="Description">
            <Editor
              toolbarClassName="toolbarClassName"
              wrapperClassName="wrapperClassName"
              editorClassName="editor"
              onEditorStateChange={onEditorStateChange}
            />
          </FormContainer>
          {type?.name === 'Digital' ? (
            <>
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
            ''
          )}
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
