import { Box, Button, Checkbox, Stack } from '@chakra-ui/react';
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

const NoteInfo: FC<{
  data?: any;
  setPolicyAsUrl: any;
  setTcAsUrl: any;
  tcAsUrl: any;
  policyAsUrl: any;
  setReturnAndRefundPolicyAsUrl: any;
  returnAndRefundPolicyAsUrl: any;
}> = ({
  data,
  setPolicyAsUrl,
  setReturnAndRefundPolicyAsUrl,
  returnAndRefundPolicyAsUrl,
  setTcAsUrl,
  tcAsUrl,
  policyAsUrl,
}) => {
  const { control } = useFormContext();
  const setCurrentNav = useNavigation((state) => state.setPage);
  const [editor, setEditor] = useState<any>(EditorState.createEmpty());
  const [termsAndCondition, setTermsAndCondition] = useState<any>(EditorState.createEmpty());
  const [policy, setPolicy] = useState<any>(EditorState.createEmpty());
  const [returnAndRefundPolicy, setReturnAndRefundPolicy] = useState<any>(EditorState.createEmpty());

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

      const textToConvertReturnAndRefundPolicy = data?.note?.refund_and_returns_policy ?? '<p></p>';
      const blocksFromHTMLReturnAndRefundPolicy = convertFromHTML(textToConvertReturnAndRefundPolicy);
      const contentStateReturnAndRefundPolicy = ContentState.createFromBlockArray(
        blocksFromHTMLReturnAndRefundPolicy.contentBlocks,
        blocksFromHTMLReturnAndRefundPolicy.entityMap
      );
      const newStateReturnAndRefundPolicy = EditorState.createWithContent(contentStateReturnAndRefundPolicy);
      setReturnAndRefundPolicy(newStateReturnAndRefundPolicy);
    }, 500);

    setPolicyAsUrl(data?.note?.policy_as_url);
    setTcAsUrl(data?.note?.tc_as_url);
  }, data?.note);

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

          <FormContainer label="Use URL in Terms and Condition" mt="100px">
            <Controller
              control={control}
              name="tc_as_url"
              render={({ field: { value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={tcAsUrl}
                    value={value}
                    onChange={(): void => setTcAsUrl(!tcAsUrl)}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>
          {tcAsUrl ? (
            <>
              <FormContainer label="Terms and Condition URL">
                <Controller
                  control={control}
                  name="terms_and_condition_url"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField
                      type="text"
                      value={value ?? data?.note?.terms_and_condition_url}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                  )}
                />
              </FormContainer>
            </>
          ) : (
            <>
              <FormContainer label="Terms and Condition">
                <Controller
                  control={control}
                  name="terms_and_condition"
                  render={({ field }): ReactElement => (
                    <Editor
                      editorState={field.value ?? termsAndCondition}
                      toolbarClassName="toolbarClassName"
                      wrapperClassName="wrapperClassName"
                      editorClassName="editorLegalNote"
                      onEditorStateChange={(editorState: any): void => {
                        convertToRaw(editorState?.getCurrentContent());
                        field.onChange(editorState);
                      }}
                    />
                  )}
                />
              </FormContainer>
            </>
          )}

          <FormContainer label="Use URL in Privacy Policy" mt="100px">
            <Controller
              control={control}
              name="policy_as_url"
              render={({ field: { value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={policyAsUrl}
                    value={value}
                    onChange={(): void => setPolicyAsUrl(!policyAsUrl)}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>
          {policyAsUrl ? (
            <>
              <FormContainer label="Privacy Policy URL">
                <Controller
                  control={control}
                  name="policy_url"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField
                      type="text"
                      value={value ?? data?.note?.policy_url}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                  )}
                />
              </FormContainer>
            </>
          ) : (
            <>
              <FormContainer label="Privacy Policy">
                <Controller
                  control={control}
                  name="policy"
                  render={({ field }): ReactElement => (
                    <Editor
                      editorState={field.value ?? policy}
                      toolbarClassName="toolbarClassName"
                      wrapperClassName="wrapperClassName"
                      editorClassName="editorLegalNote"
                      onEditorStateChange={(editorState: any): void => {
                        convertToRaw(editorState?.getCurrentContent());
                        field.onChange(editorState);
                      }}
                    />
                  )}
                />
              </FormContainer>
            </>
          )}

          <FormContainer label="Use URL in Refund and Returns Policy" mt="100px">
            <Controller
              control={control}
              name="refund_and_returns_policy_as_url"
              render={({ field: { value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={returnAndRefundPolicyAsUrl}
                    value={value}
                    onChange={(): void => setReturnAndRefundPolicyAsUrl(!returnAndRefundPolicyAsUrl)}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>
          {returnAndRefundPolicyAsUrl ? (
            <>
              <FormContainer label="Refund and Returns Policy URL">
                <Controller
                  control={control}
                  name="refund_and_returns_policy_url"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField
                      type="text"
                      value={value ?? data?.note?.refund_and_returns_policy_url}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                  )}
                />
              </FormContainer>
            </>
          ) : (
            <>
              <FormContainer label="Refund and Returns Policy">
                <Controller
                  control={control}
                  name="refund_and_returns_policy"
                  render={({ field }): ReactElement => (
                    <Editor
                      editorState={field.value ?? returnAndRefundPolicy}
                      toolbarClassName="toolbarClassName"
                      wrapperClassName="wrapperClassName"
                      editorClassName="editorLegalNote"
                      onEditorStateChange={(editorState: any): void => {
                        convertToRaw(editorState?.getCurrentContent());
                        field.onChange(editorState);
                      }}
                    />
                  )}
                />
              </FormContainer>
            </>
          )}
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
