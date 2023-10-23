import { Box, Button, chakra, Flex, Image, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_SELECTIONS } from 'constants/api';
import { startCase } from 'lodash';
import Multiselect from 'multiselect-react-dropdown';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';

const AddPageInfo: FC<{ payloads; carouselContents; setCarouselContents }> = ({
  payloads,
  carouselContents,
  setCarouselContents,
}) => {
  const { control, watch, setValue } = useFormContext();

  const { data } = useQuery('fetchData', FETCH_SELECTIONS);

  const type = watch('type');
  const bannerImage = watch('banner_image');

  const pageContent = ['Banner'];

  const sectionTypes = ['Product', 'Store', 'StoreCategory'];

  // const [carouselContents, setCarouselContents] = useState([{
  //     'type': '',
  //     'image': null,
  //     'content_id': []
  //   }]);
  const [sectionType, setSectionType] = useState('');

  const removeCarouselContent = (index): void => {
    const temp = [...carouselContents];
    temp.splice(index, 1);

    setCarouselContents(temp);
  };

  const addNewCarouselContent = (): void => {
    setCarouselContents((data) => [...data, { type: '', image: '', content_id: '' }]);
  };

  const bannerTypes = pageContent.filter((q) => q === type?.label)[0];

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Controller
          control={control}
          name="name"
          rules={{ required: 'Name is required' }}
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Name" errorMessage={error?.message ?? ''}>
              <TextField onChange={onChange} name="name" value={value ?? payloads.name} onBlur={onBlur} />
            </FormContainer>
          )}
        />

        <Controller
          control={control}
          name="type"
          rules={{ required: 'Type is required' }}
          render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Type of Page" errorMessage={error?.message ?? ''}>
              <Menu>
                <MenuButton
                  as={Button}
                  w="15.5rem"
                  variant="transparent"
                  rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                >
                  {value?.label ?? payloads.type}
                </MenuButton>
                <MenuList color="black">
                  {data?.data?.selections?.store?.map((type) => (
                    <>
                      <MenuItem
                        _hover={{ bg: 'blue.200', color: 'white' }}
                        onClick={(): void => onChange(type, (payloads.type = type.value))}
                      >
                        {type.label}
                      </MenuItem>
                    </>
                  ))}
                </MenuList>
              </Menu>
            </FormContainer>
          )}
        />

        {type?.label === 'Banner' &&
          carouselContents.map((content, index) => {
            return (
              <>
                <FormContainer label="Section Type">
                  <Controller
                    control={control}
                    name={'section_types[' + index + ']'}
                    render={({ field: { onChange } }): ReactElement => (
                      <Menu>
                        <MenuButton
                          as={Button}
                          w="250px"
                          variant="transparent"
                          textAlign="left"
                          rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                        >
                          {startCase(content?.type)}
                        </MenuButton>

                        <MenuList color="black" textAlign="left">
                          {sectionTypes.map((type) => (
                            <>
                              <MenuItem
                                _hover={{ bg: 'blue.200', color: 'white' }}
                                onClick={(): void => {
                                  onChange(type);
                                  content.type = type;
                                  setSectionType(type);
                                }}
                              >
                                {startCase(type)}
                              </MenuItem>
                            </>
                          ))}
                        </MenuList>
                      </Menu>
                    )}
                  />
                </FormContainer>
                <FormContainer label=" Page content">
                  <chakra.input
                    name={'banner_image[' + index + ']'}
                    type="file"
                    id={'banner_image[' + index + ']'}
                    d="none"
                    onChange={(e): void => {
                      setValue('banner_image', e.target.files);
                      content.image = e.target.files ? e.target.files[0] : null;
                    }}
                  />
                  <chakra.label htmlFor={'banner_image[' + index + ']'}>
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
                      {bannerImage && <Text ml={2}>{content.image?.name}</Text>}
                    </Flex>
                  </chakra.label>
                </FormContainer>
                {sectionType != '' ? (
                  <FormContainer label="Content">
                    <Controller
                      control={control}
                      name={'content_ids[' + index + ']'}
                      render={({ field: { onChange, value } }): ReactElement => (
                        <Menu>
                          <MenuButton
                            as={Button}
                            w="250px"
                            variant="transparent"
                            textAlign="left"
                            rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                          >
                            {startCase(value?.name)}
                          </MenuButton>

                          <MenuList color="black" textAlign="left">
                            {type?.selections[content.type]?.map((type) => (
                              <>
                                <MenuItem
                                  _hover={{ bg: 'blue.200', color: 'white' }}
                                  onClick={(): void => {
                                    onChange(type);
                                    content.content_id = type?.id;
                                  }}
                                >
                                  {startCase(type?.name)}
                                </MenuItem>
                              </>
                            ))}
                          </MenuList>
                        </Menu>
                      )}
                    />
                  </FormContainer>
                ) : null}
                <Button borderRadius="5px" variant="success" type="button" width="auto" onClick={addNewCarouselContent}>
                  +
                </Button>{' '}
                &nbsp;
                {index > 0 ? (
                  <>
                    <Button
                      borderRadius="5px"
                      variant="danger"
                      type="button"
                      width="auto"
                      onClick={(): void => {
                        removeCarouselContent(index);
                      }}
                    >
                      x
                    </Button>
                  </>
                ) : null}
              </>
            );
          })}

        {type?.label != 'Banner' && (
          <Controller
            control={control}
            name="content_ids"
            rules={{ required: 'Content is required' }}
            render={({ field: { onChange }, fieldState: { error } }): ReactElement => {
              return (
                <FormContainer label=" Page content" errorMessage={error?.message ?? ''}>
                  <Multiselect
                    style={{ color: 'black' }}
                    options={type?.selections}
                    selectedValues={payloads.content_ids}
                    onSelect={onChange}
                    onRemove={onChange}
                    displayValue="id_name"
                    singleSelect={bannerTypes !== type?.label ? false : true}
                  />
                </FormContainer>
              );
            }}
          />
        )}

        {/* {pageContent.map(
          (q) =>
            type?.label === q && (
                <Button borderRadius="5px" variant="success" type="button" width="auto">
                  +
                </Button>
            )
        )} */}
      </Box>
    </Stack>
  );
};

export default AddPageInfo;
