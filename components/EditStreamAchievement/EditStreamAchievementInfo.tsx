import { Box, Button, Image, Menu, MenuButton, MenuItem, MenuList, Stack } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import { streamAchievementSections, streamAchievementTypes } from 'constants/mockData';
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js';
import dynamic from 'next/dynamic';
import { FC, ReactElement, useEffect, useState } from 'react';
import { EditorProps } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { Controller, useFormContext } from 'react-hook-form';
const Editor = dynamic<EditorProps>(() => import('react-draft-wysiwyg').then((mod) => mod.Editor), { ssr: false });

const EditStreamAchievementInfo: FC<{ data?: any }> = ({ data }) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  const [, setType] = useState<any | null>(data?.type);
  const [section, setSection] = useState<any | null>({ name: data?.section_formatted, key: data?.section });

  const [editor, setEditor] = useState<any>(EditorState.createEmpty());

  useEffect(() => {
    const textToConvert = data?.description ?? '<p></p>';
    const blocksFromHTML = convertFromHTML(textToConvert);
    const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap);
    const newState = EditorState.createWithContent(contentState);
    setEditor(newState);
  }, [data?.description]);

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
            name="section"
            // rules={{ required: 'Section is required' }}
            render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
              <FormContainer label="Section" errorMessage={error?.message ?? ''}>
                <Menu>
                  <MenuButton
                    as={Button}
                    w="15.5rem"
                    variant="transparent"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {value?.name ?? data?.section_formatted}
                  </MenuButton>
                  <MenuList color="black">
                    {streamAchievementSections.map((section) => (
                      <>
                        <MenuItem
                          _hover={{ bg: 'blue.200', color: 'white' }}
                          onClick={(): void => onChange(section, setSection(section))}
                        >
                          {section.name}
                        </MenuItem>
                      </>
                    ))}
                  </MenuList>
                </Menu>
              </FormContainer>
            )}
          />

          {section?.name == 'Emoji' ? (
            <>
              <FormContainer label="Unlock total slot">
                <Controller
                  control={control}
                  name="slot_count_achievement"
                  render={({ field: { onChange, onBlur, value } }): ReactElement => (
                    <TextField
                      type="number"
                      value={value ?? data?.slot_count_achievement}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                  )}
                />
              </FormContainer>
            </>
          ) : (
            ''
          )}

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
                    {value?.name ?? data?.type_formatted}
                  </MenuButton>
                  <MenuList color="black">
                    {streamAchievementTypes.map((type) => (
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

          <FormContainer label="Goal">
            <Controller
              control={control}
              name="total_achievement_count"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="number"
                  value={value ?? data?.total_achievement_count}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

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

export default EditStreamAchievementInfo;
