import { Box, Button, Image, Menu, MenuButton, MenuItem, MenuList, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { agreementsType } from 'constants/mockData';
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js';
import dynamic from 'next/dynamic';
import { FC, ReactElement, useEffect, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, useFormContext } from 'react-hook-form';
const Editor = dynamic<EditorProps>(() => import('react-draft-wysiwyg').then((mod) => mod.Editor), { ssr: false });

const AgreementInfo: FC<{ data?: any }> = ({ data }) => {
  const { control } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const [editor, setEditor] = useState<any>(EditorState.createEmpty());
  const [, setType] = useState(data?.type);

  useEffect(() => {
    const textToConvert = data?.content ?? '<p></p>';
    const blocksFromHTML = convertFromHTML(textToConvert);
    const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap);
    const newState = EditorState.createWithContent(contentState);
    setEditor(newState);
  }, [data?.content]);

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
                    {agreementsType.map((type) => (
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

          <FormContainer label="Version">
            <Controller
              control={control}
              name="version"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.version} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Content">
            <Controller
              control={control}
              name="content"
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
            Update Agreement
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default AgreementInfo;
