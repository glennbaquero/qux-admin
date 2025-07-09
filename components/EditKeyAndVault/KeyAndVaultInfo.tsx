import { Box, Button, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js';
import dynamic from 'next/dynamic';
import { FC, ReactElement, useEffect, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, useFormContext } from 'react-hook-form';
const Editor = dynamic<EditorProps>(() => import('react-draft-wysiwyg').then((mod) => mod.Editor), { ssr: false });

const KeyAndVaultInfo: FC<{ data?: any }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  const [editor, setEditor] = useState<any>(EditorState.createEmpty());
  const [shortEditor, setShortEditor] = useState<any>(EditorState.createEmpty());

  useEffect(() => {
    const textToConvert = data?.description ?? '<p></p>';
    const blocksFromHTML = convertFromHTML(textToConvert);
    const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap);
    const newState = EditorState.createWithContent(contentState);
    setEditor(newState);

    const shortTextToConvert = data?.short_description ?? '<p></p>';
    const shortBlocksFromHTML = convertFromHTML(shortTextToConvert);
    const shortContentState = ContentState.createFromBlockArray(
      shortBlocksFromHTML.contentBlocks,
      shortBlocksFromHTML.entityMap
    );
    const shortNewState = EditorState.createWithContent(shortContentState);
    setShortEditor(shortNewState);
  }, [data?.description, data?.short_description]);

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

          <FormContainer label="Seller">
            <Controller
              control={control}
              name="seller"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.seller} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Price">
            <Controller
              control={control}
              name="price"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="number" value={value ?? data?.price} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Stock">
            <Controller
              control={control}
              name="stock"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="number" value={value ?? data?.stock} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Short Description">
            <Controller
              control={control}
              name="short_description"
              render={({ field }): ReactElement => (
                <Editor
                  editorState={field.value ?? shortEditor}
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
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('keys-and-vaults')}>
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
            Save
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default KeyAndVaultInfo;
