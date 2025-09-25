import { Box, chakra, Flex, Image, Link, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import { FC } from 'react';
import { useFormContext } from 'react-hook-form';

const ImageInfo: FC<{ data?: any }> = ({ data }) => {
  const { setValue, watch } = useFormContext();
  const mainImage = watch('main_image');
  const image2 = watch('image_2');
  const image3 = watch('image_3');
  const image4 = watch('image_4');
  const image5 = watch('image_5');

  const resources = watch('resources');
  const resources1 = watch('resources1');
  const resources2 = watch('resources2');
  const resources3 = watch('resources3');
  const resources4 = watch('resources4');

  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';
  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <Image src={data?.images?.[0]} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
        <FormContainer label="Main Image">
          <chakra.input
            type="file"
            id="main_image"
            d="none"
            onChange={(e): void => setValue('main_image', e.target.files)}
          />
          <chakra.label htmlFor="main_image">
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
                {(mainImage && <Text ml={2}>{mainImage[0]?.name}</Text>) ?? 'Upload image'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Image src={data?.images?.[1]} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
        <FormContainer label="Image 2">
          <chakra.input type="file" id="image_2" d="none" onChange={(e): void => setValue('image_2', e.target.files)} />
          <chakra.label htmlFor="image_2">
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
                {(image2 && <Text ml={2}>{image2[0]?.name}</Text>) ?? 'Upload image'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Image src={data?.images?.[2]} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
        <FormContainer label="Image 3">
          <chakra.input type="file" id="image_3" d="none" onChange={(e): void => setValue('image_3', e.target.files)} />
          <chakra.label htmlFor="image_3">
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
                {(image3 && <Text ml={2}>{image3[0]?.name}</Text>) ?? 'Upload image'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Image src={data?.images?.[3]} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
        <FormContainer label="Image 4">
          <chakra.input type="file" id="image_4" d="none" onChange={(e): void => setValue('image_4', e.target.files)} />
          <chakra.label htmlFor="image_4">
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
                {(image4 && <Text ml={2}>{image4[0]?.name}</Text>) ?? 'Upload image'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Image src={data?.images?.[4]} width="100px" height="100px" fallbackSrc={fallbackImgSrc} />
        <FormContainer label="Image 5">
          <chakra.input type="file" id="image_5" d="none" onChange={(e): void => setValue('image_5', e.target.files)} />
          <chakra.label htmlFor="image_5">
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
                {(image5 && <Text ml={2}>{image5[0]?.name}</Text>) ?? 'Upload image'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
      </Stack>

      <Stack m="30px">
        <FormContainer label="Resources">
          <chakra.input
            type="file"
            id="resources"
            d="none"
            onChange={(e): void => setValue('resources', e.target.files)}
          />
          <chakra.label htmlFor="resources">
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
                {(resources && <Text ml={2}>{resources[0]?.name}</Text>) ?? 'Upload resource'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Link href={data?.resources?.[0]}>View Resource</Link>
        <FormContainer label="Resources">
          <chakra.input
            type="file"
            id="resources1"
            d="none"
            onChange={(e): void => setValue('resources1', e.target.files)}
          />
          <chakra.label htmlFor="resources1">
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
                {(resources1 && <Text ml={2}>{resources1[0]?.name}</Text>) ?? 'Upload resource'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Link href={data?.resources?.[1]}>View Resource</Link>
        <FormContainer label="Resources">
          <chakra.input
            type="file"
            id="resources2"
            d="none"
            onChange={(e): void => setValue('resources2', e.target.files)}
          />
          <chakra.label htmlFor="resources2">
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
                {(resources2 && <Text ml={2}>{resources2[0]?.name}</Text>) ?? 'Upload resource'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Link href={data?.resources?.[2]}>View Resource</Link>
        <FormContainer label="Resources">
          <chakra.input
            type="file"
            id="resources3"
            d="none"
            onChange={(e): void => setValue('resources3', e.target.files)}
          />
          <chakra.label htmlFor="resources3">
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
                {(resources3 && <Text ml={2}>{resources3[0]?.name}</Text>) ?? 'Upload resource'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Link href={data?.resources?.[3]}>View Resource</Link>
        <FormContainer label="Resources">
          <chakra.input
            type="file"
            id="resources4"
            d="none"
            onChange={(e): void => setValue('resources4', e.target.files)}
          />
          <chakra.label htmlFor="resources4">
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
                {(resources4 && <Text ml={2}>{resources4[0]?.name}</Text>) ?? 'Upload resource'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
        <Link href={data?.resources?.[4]}>View Resource</Link>
      </Stack>
    </Box>
  );
};

export default ImageInfo;
