import { Box, Button, Flex, Stack, Text, chakra } from '@chakra-ui/react';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';

const QuxPayPluginInfo: FC = () => {
  const { control, setValue, watch } = useFormContext();
  const obfuscateFile = watch('obfuscate_file');
  const unobfuscateFile = watch('unobfuscate_file');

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
          <FormContainer label="Language">
            <Controller
              control={control}
              name="language"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Obfuscate File (zip)">
            <chakra.input
              type="file"
              id="obfuscate_file"
              d="none"
              onChange={(e): void => setValue('obfuscate_file', e.target.files)}
            />
            <chakra.label htmlFor="obfuscate_file">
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
                  {(obfuscateFile && <Text ml={2}>{obfuscateFile[0]?.name}</Text>) ?? 'Upload compress file'}
                </Box>
              </Flex>
            </chakra.label>
          </FormContainer>
          <FormContainer label="Unobfuscate File (zip)">
            <chakra.input
              type="file"
              id="unobfuscate_file"
              d="none"
              onChange={(e): void => setValue('unobfuscate_file', e.target.files)}
            />
            <chakra.label htmlFor="unobfuscate_file">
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
                  {(unobfuscateFile && <Text ml={2}>{unobfuscateFile[0]?.name}</Text>) ?? 'Upload uncompress file'}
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
