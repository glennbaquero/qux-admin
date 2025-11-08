import { Box, Button, Flex, Stack, Text, chakra } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import { FC, useState } from 'react';
import { useFormContext } from 'react-hook-form';

const ImageInfo: FC<{ data?: any }> = ({ data }) => {
  const { setValue, watch } = useFormContext();
  const existingImagesCount = data?.images?.length || 1;
  const [imagesCount, setImagesCount] = useState(existingImagesCount);

  const images = Array.from({ length: imagesCount }).map((_, i) => watch(`image_${i + 1}`));

  const renderFileInput = (
    id: string,
    fileList: FileList | undefined,
    existingImageUrl: string | undefined,
    labelText = 'Upload file'
  ): React.ReactNode => (
    <>
      <chakra.input
        type="file"
        id={id}
        d="none"
        onChange={(e: React.ChangeEvent<HTMLInputElement>): void => setValue(id, e.target.files)}
      />
      <chakra.label htmlFor={id}>
        <Flex direction="column" gap={2}>
          {existingImageUrl && (
            <Box mb={2}>
              <Text fontSize="12px" color="gray.300" mb={1}>
                Current image:
              </Text>
              <Box
                as="img"
                src={existingImageUrl}
                alt="Current"
                maxH="150px"
                maxW="100%"
                objectFit="contain"
                borderRadius="4px"
                bg="gray.700"
                p={2}
              />
            </Box>
          )}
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
            {fileList ? <Text ml={2}>{fileList[0].name}</Text> : existingImageUrl ? 'Replace image' : labelText}
          </Box>
        </Flex>
      </chakra.label>
    </>
  );

  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <Flex justify="space-between" align="center" mb={2}>
          <Text color="white">Images</Text>
          <Flex gap={2}>
            <Button size="sm" variant="outline" onClick={(): void => setImagesCount((prev) => Math.max(1, prev - 1))}>
              -
            </Button>
            <Button size="sm" variant="outline" onClick={(): void => setImagesCount((prev) => prev + 1)}>
              +
            </Button>
          </Flex>
        </Flex>

        {images.map((_, idx) => {
          const existingImageUrl = data?.images?.[idx];
          return (
            <FormContainer key={`image-${idx}`} label={`Image ${idx + 1}`}>
              {renderFileInput(`image_${idx + 1}`, watch(`image_${idx + 1}`), existingImageUrl, 'Upload image')}
            </FormContainer>
          );
        })}
      </Stack>
    </Box>
  );
};

export default ImageInfo;
