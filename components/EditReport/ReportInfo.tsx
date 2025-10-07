import { Box, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC } from 'react';

const ReportInfo: FC<{ data?: any }> = ({ data }) => {
  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';
  return (
    <Box bg="gray.600" w="100%" h="auto" mr="24px" mt="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Reported By">
            <TextField defaultValue={data?.reported_by ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Reported User">
            <TextField defaultValue={data?.reported_user ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Room ID">
            <TextField defaultValue={data?.room_id ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Category Selected">
            <TextField defaultValue={data?.category ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Sub Category Selected">
            <TextField defaultValue={data?.sub_category ?? ''} type="text" isDisabled />
          </FormContainer>

          <FormContainer label="Date">
            <TextField defaultValue={data?.created_at ?? ''} type="text" isDisabled />
          </FormContainer>

          {Array.isArray(data?.screenshots) && data.screenshots.length > 0 && (
            <Box mt="2rem">
              <Text fontWeight="bold" color="white" mb="1rem">
                Screenshots
              </Text>
              <SimpleGrid columns={[2, null, 3]} spacing="10px">
                {data.screenshots.map((img: string, idx: number) => (
                  <Image
                    key={idx}
                    src={img}
                    fallbackSrc={fallbackImgSrc}
                    alt={`screenshot-${idx}`}
                    width="120px"
                    height="120px"
                    objectFit="cover"
                    borderRadius="10px"
                    border="2px solid #444"
                  />
                ))}
              </SimpleGrid>
            </Box>
          )}
        </Box>
      </Stack>
    </Box>
  );
};

export default ReportInfo;
