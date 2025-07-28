import { CopyIcon } from '@chakra-ui/icons';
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
import Reports from '@components/EditUser/Reports';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import useNavigation from '@store/useNavigation';
import { FETCH_UPSELL_SELECTIONS } from 'constants/api';
import { quxProductTypes, weightUnitTypes } from 'constants/mockData';
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js';
import Multiselect from 'multiselect-react-dropdown';
import dynamic from 'next/dynamic';
import { FC, ReactElement, useEffect, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
const Editor = dynamic<EditorProps>(() => import('react-draft-wysiwyg').then((mod) => mod.Editor), { ssr: false });

const ProductInfo: FC<{ data?: any; channel?: any; setChannel }> = ({ data, channel, setChannel }) => {
  const { control, watch, setValue } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const setProductId = useById((e) => e.setId);
  const [recurringMonthly, setRecurringMonthly] = useState(data?.recurring_monthly);
  const [recurringYearly, setRecurringYearly] = useState(data?.recurring_yearly);
  const [visible, setVisible] = useState(data?.visible);
  const [showImage, setShowImage] = useState(data?.show_image);
  const [showChannelImage, setShowChannelImage] = useState(data?.channel_image_visible);
  const [allowGiftCardPurchase, setAllowGiftCardPurchase] = useState(data?.allow_gift_card_purchase);
  const [type, setType] = useState(data?.type);
  const [editor, setEditor] = useState<any>(EditorState.createEmpty());
  localStorage.setItem('product', JSON.stringify(data));
  const upsellSelections = useQuery(['fetchData', data?.id], FETCH_UPSELL_SELECTIONS);

  const [specEditor, setSpecEditor] = useState<any>(EditorState.createEmpty());
  const [overview, setOverview] = useState<any>(EditorState.createEmpty());
  const channelImage = watch('channel_image');
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

  // const onEditorStateChange = (editorState): void => {
  //   setEditorState(draftToHtml(convertToRaw(editorState.getCurrentContent())));
  // };

  useEffect(() => {
    setTimeout(() => {
      setChannel(data?.channels);
      const textToConvert = data?.description ?? '<p></p>';
      const blocksFromHTML = convertFromHTML(textToConvert);
      const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap);
      const newState = EditorState.createWithContent(contentState);
      setEditor(newState);

      const textToConvertSpec = data?.specifications ?? '<p></p>';
      const blocksFromHTMLSpec = convertFromHTML(textToConvertSpec);
      const contentStateSpec = ContentState.createFromBlockArray(
        blocksFromHTMLSpec.contentBlocks,
        blocksFromHTMLSpec.entityMap
      );
      const newStateSpec = EditorState.createWithContent(contentStateSpec);
      setSpecEditor(newStateSpec);

      const textToConvertOverview = data?.overview ?? '<p></p>';
      const blocksFromHTMLOverview = convertFromHTML(textToConvertOverview);
      const contentStateOverview = ContentState.createFromBlockArray(
        blocksFromHTMLOverview.contentBlocks,
        blocksFromHTMLOverview.entityMap
      );
      const newStateOverview = EditorState.createWithContent(contentStateOverview);
      setOverview(newStateOverview);

      setRecurringMonthly(data?.recurring_monthly);
      setRecurringYearly(data?.recurring_yearly);
      setVisible(data?.visible);
      setAllowGiftCardPurchase(data?.allow_gift_card_purchase);
      setShowImage(data?.show_image);
      setShowChannelImage(data?.channel_image_visible);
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

  useEffect(() => {
    quxProductTypes.forEach((type) => {
      if (type.name === data?.type) {
        setType(type);
      }
    });
  }, data);

  // useEffect(() => {
  //   setCategory('');
  // }, [type]);

  const [, setCategory] = useState(data?.category);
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

          <FormContainer label="Success checkout redirect">
            <Controller
              control={control}
              name="checkout_success_url"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.checkout_success_url}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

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
                    selectedValues={data?.upsells}
                  />
                );
              }}
            />
          </FormContainer>

          <Controller
            control={control}
            name="type"
            // rules={{ required: 'Type is required' }}
            render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
              <FormContainer label="Type" errorMessage={error?.message ?? ''}>
                <Menu>
                  <MenuButton
                    as={Button}
                    w="15.5rem"
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {value?.name ?? data?.type}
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
          <FormContainer label="Visible">
            <Controller
              control={control}
              name="visible"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox isChecked={value ?? visible} value={value} onChange={onChange} colorScheme="green" />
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
                  <Checkbox
                    isChecked={value ?? allowGiftCardPurchase}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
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
                  <Checkbox isChecked={value ?? showImage} value={value} onChange={onChange} colorScheme="green" />
                </Box>
              )}
            />
          </FormContainer>
          {type ? (
            <Controller
              control={control}
              name="category"
              // rules={{ required: 'Category is required' }}
              render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
                <FormContainer label="Category" errorMessage={error?.message ?? ''}>
                  <Menu>
                    <MenuButton
                      as={Button}
                      w="15.5rem"
                      variant="transparent"
                      rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                    >
                      {value?.name ?? data?.category}
                    </MenuButton>
                    <MenuList color="black">
                      {type?.categories?.map((category) => (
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
                    <TextField type="text" value={value ?? data?.weight} onChange={onChange} onBlur={onBlur} />
                  )}
                />
              </FormContainer>

              <Controller
                control={control}
                name="weight_unit_type"
                // rules={{ required: 'Category is required' }}
                render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
                  <FormContainer label="Weight Unit Type" errorMessage={error?.message ?? ''}>
                    <Menu>
                      <MenuButton
                        as={Button}
                        w="15.5rem"
                        variant="transparent"
                        rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                      >
                        {value ?? data?.weight_unit_type}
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
                  <TextField type="text" value={value ?? data?.shipping_fixed} onChange={onChange} onBlur={onBlur} />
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
                      <Checkbox
                        isChecked={value ?? showChannelImage}
                        value={value}
                        onChange={onChange}
                        colorScheme="green"
                      />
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
                  <Checkbox
                    isChecked={value ?? recurringMonthly}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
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
                  <Checkbox
                    isChecked={value ?? recurringYearly}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>
          {/* <FormContainer label="Description">
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <Textarea
                  value={value ?? data?.description}
                  onChange={onChange}
                  onBlur={onBlur}
                  w="100%"
                  background="white"
                  color="black"
                />
              )}
            />
          </FormContainer> */}

          <FormContainer label="Description Header">
            <Controller
              control={control}
              name="description_header"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.description_header} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Description">
            <Controller
              control={control}
              name="description"
              render={({ field }): ReactElement => (
                <Editor
                  editorState={field.value ?? editor}
                  toolbarClassName="toolbarClassName"
                  wrapperClassName="wrapperClassName"
                  editorClassName="editor"
                  onEditorStateChange={(editorState: any): void => {
                    convertToRaw(editorState?.getCurrentContent());
                    field.onChange(editorState);
                  }}
                />
              )}
            />
          </FormContainer>
          <br />
          <br />
          <br />
          <FormContainer label="Specifications">
            <Controller
              control={control}
              name="specifications"
              render={({ field }): ReactElement => (
                <Editor
                  editorState={field.value ?? specEditor}
                  toolbarClassName="toolbarClassName"
                  wrapperClassName="wrapperClassName"
                  editorClassName="editor"
                  onEditorStateChange={(editorState: any): void => {
                    convertToRaw(editorState?.getCurrentContent());
                    field.onChange(editorState);
                  }}
                />
              )}
            />
          </FormContainer>
          <br />
          <br />
          <br />
          <FormContainer label="Overview">
            <Controller
              control={control}
              name="overview"
              render={({ field }): ReactElement => (
                <Editor
                  editorState={field.value ?? overview}
                  toolbarClassName="toolbarClassName"
                  wrapperClassName="wrapperClassName"
                  editorClassName="editor"
                  onEditorStateChange={(editorState: any): void => {
                    convertToRaw(editorState?.getCurrentContent());
                    field.onChange(editorState);
                  }}
                />
              )}
            />
          </FormContainer>
          <br />
          <br />
          <br />
          <Reports data={data?.reports} title="Product Reports" />
          <br />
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

                    <Image src={content?.image_url} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
                      <Button
                        variant="ghost"
                        colorScheme="black"
                        height="24px"
                        onClick={(): void => {
                          navigator.clipboard.writeText(content?.image_url);
                        }}
                        >
                          <CopyIcon />
                      </Button>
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
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('qux-webstore')}>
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
            Update Product
          </Button>

          <Button
            borderRadius="5px"
            variant="transparent"
            onClick={(): void => {
              setCurrentNav('add-sku');
              setProductId(data?.id);
            }}
          >
            Add Product Variant
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProductInfo;
