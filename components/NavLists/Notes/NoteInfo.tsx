import { Box, Button, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import useNavigation from '@store/useNavigation';
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js';
import dynamic from 'next/dynamic';
import { FC, ReactElement, useEffect, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, useFormContext } from 'react-hook-form';
const Editor = dynamic<EditorProps>(() => import('react-draft-wysiwyg').then((mod) => mod.Editor), { ssr: false });

const NoteInfo: FC<{ data?: any }> = ({ data }) => {
  const { control } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const [editor, setEditor] = useState<any>(EditorState.createEmpty());
  const [termsAndCondition, setTermsAndCondition] = useState<any>(EditorState.createEmpty());
  const [policy, setPolicy] = useState<any>(EditorState.createEmpty());

  // const onEditorStateChange = (editorState): void => {
  //   setEditorState(draftToHtml(convertToRaw(editorState.getCurrentContent())));
  // };

  useEffect(() => {
    setTimeout(() => {
      const textToConvert = data?.note?.about ?? '<p></p>';
      const blocksFromHTML = convertFromHTML(textToConvert);
      const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap);
      const newState = EditorState.createWithContent(contentState);
      setEditor(newState);

      const textToConvertTC = data?.note?.terms_and_condition ?? '<p></p>';
      const blocksFromHTMLTC = convertFromHTML(textToConvertTC);
      const contentStateTC = ContentState.createFromBlockArray(
        blocksFromHTMLTC.contentBlocks,
        blocksFromHTMLTC.entityMap
      );
      const newStateTC = EditorState.createWithContent(contentStateTC);
      setTermsAndCondition(newStateTC);

      const textToConvertPolicy = data?.note?.policy ?? '<p></p>';
      const blocksFromHTMLPolicy = convertFromHTML(textToConvertPolicy);
      const contentStatePolicy = ContentState.createFromBlockArray(
        blocksFromHTMLPolicy.contentBlocks,
        blocksFromHTMLPolicy.entityMap
      );
      const newStatePolicy = EditorState.createWithContent(contentStatePolicy);
      setPolicy(newStatePolicy);
    }, 500);
  }, data?.note);

  // useEffect(() => {
  //   setCategory('');
  // }, [type]);

  return (
    <Box bg="gray.600" w="auto" h="auto" mr="24px" borderRadius="10px">
      <Stack m="30px" spacing="5rem">
        <Box>
          <FormContainer label="About">
            <Controller
              control={control}
              name="about"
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

          <FormContainer label="Terms and Condition">
            <Controller
              control={control}
              name="terms_and_condition"
              render={({ field }): ReactElement => (
                <Editor
                  editorState={field.value ?? termsAndCondition}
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

          <FormContainer label="Policy">
            <Controller
              control={control}
              name="policy"
              render={({ field }): ReactElement => (
                <Editor
                  editorState={field.value ?? policy}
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
            Update Product
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default NoteInfo;
