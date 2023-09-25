import { Box, Flex, Stack, Text, chakra } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import { FC } from 'react';
import { useFormContext } from 'react-hook-form';

const ImageInfo: FC<{ data?: any }> = ({}) => {
  const { setValue, watch } = useFormContext();
  const skuImage = watch('sku_image');
  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <FormContainer label="SKU Image">
          <chakra.input
            type="file"
            id="sku_image"
            d="none"
            onChange={(e): void => setValue('sku_image', e.target.files)}
          />
          <chakra.label htmlFor="sku_image">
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
                {(skuImage && <Text ml={2}>{skuImage[0]?.name}</Text>) ?? 'Upload image'}
              </Box>
            </Flex>
          </chakra.label>
        </FormContainer>
      </Stack>
    </Box>
  );
};

export default ImageInfo;
