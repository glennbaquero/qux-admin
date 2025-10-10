import { Box, Button, Flex, Stack, Text, chakra } from '@chakra-ui/react';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';

const QuxPayPluginInfo: FC = () => {
  const { control, setValue, watch } = useFormContext();
  const obfuscateFile = watch('file');
  const documentationFile = watch('documentation_file');

  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="Version">
            <Controller
              control={control}
              name="version"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="File (zip)">
            <chakra.input type="file" id="file" d="none" onChange={(e): void => setValue('file', e.target.files)} />
            <chakra.label htmlFor="file">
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
                  {(obfuscateFile && <Text ml={2}>{obfuscateFile[0]?.name}</Text>) ?? 'Upload file'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>
          <FormContainer label="Documentation">
            <chakra.input
              type="file"
              id="documentation_file"
              d="none"
              onChange={(e): void => setValue('documentation_file', e.target.files)}
            />
            <chakra.label htmlFor="documentation_file">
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
                  {(documentationFile && <Text ml={2}>{documentationFile[0]?.name}</Text>) ?? 'Upload file'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>
        </Box>
      </Stack>
      <Stack m="30px" direction="row" justifyContent="flex-end">
        <Button borderRadius="5px" variant="success" type="submit">
          Upload plugin
        </Button>
      </Stack>
    </Box>
  );
};

export default QuxPayPluginInfo;
