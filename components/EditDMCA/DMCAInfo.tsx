import { Box, Button, Menu, MenuButton, MenuItem, MenuList, Stack, Text, Textarea } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import Image from 'next/image';
// import useUpdateModal from '@store/useUpdateModal';
import { FETCH_DMCA_SELECTIONS } from 'constants/api';
import { caseStatus } from 'constants/mockData';
import { startCase } from 'lodash';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
import { DMCAInfoProps } from 'types/typing';

const DMCAInfo: FC<{ data?: DMCAInfoProps }> = ({ data }) => {
  const fetchData = useQuery('fetchData', FETCH_DMCA_SELECTIONS);
  const portalSelected = data?.portal;
  const isSelectedOtherReason = data?.retraction?.retraction_type === 'Other reason';
  const setCurrentNav = useNavigation((state) => state.setPage);
  // const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
  //   setTitleAndContent: e.setTitleAndContent,
  //   setVisible: e.setVisible,
  // }));
  const { control } = useFormContext();

  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Case Status Information
          </Text>
          <FormContainer label="Status">
            <Controller
              control={control}
              rules={{ required: 'Case Status is required' }}
              name="case_status"
              render={({ field: { onChange, value } }): ReactElement => (
                <Menu>
                  <MenuButton
                    as={Button}
                    w="250px"
                    variant="transparent"
                    textAlign="left"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {!value ? startCase(data?.case_status) : startCase(value)}
                  </MenuButton>
                  {data?.case_status !== 'close' ? (
                    <MenuList color="black" textAlign="left">
                      {caseStatus.map((status) => (
                        <>
                          <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(status)}>
                            {startCase(status)}
                          </MenuItem>
                        </>
                      ))}
                    </MenuList>
                  ) : null}
                </Menu>
              )}
            />
          </FormContainer>

          <FormContainer label="Portal">
            <Controller
              control={control}
              rules={{ required: 'Portal is required' }}
              name="portal_id"
              render={({ field: { onChange, value } }): ReactElement => (
                <Menu>
                  <MenuButton
                    as={Button}
                    w="250px"
                    variant="transparent"
                    textAlign="left"
                    rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
                  >
                    {!value ? portalSelected?.name : value.portal_name}
                  </MenuButton>
                  {!portalSelected ? (
                    <MenuList color="black" textAlign="left">
                      {fetchData.data?.data?.portals?.map((portal) => (
                        <>
                          <MenuItem _hover={{ bg: 'blue.200', color: 'white' }} onClick={(): void => onChange(portal)}>
                            {portal.portal_name}
                          </MenuItem>
                        </>
                      ))}
                    </MenuList>
                  ) : null}
                </Menu>
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Claimant Information
          </Text>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Email">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.email} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone Number">
            <Controller
              control={control}
              name="phone_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.phone_number} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Address">
            <Controller
              control={control}
              name="address"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.address} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Copyrighted Work Information
          </Text>
          <FormContainer label="Title">
            <Controller
              control={control}
              name="title_copyrighted_work"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.title_copyrighted_work}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Description">
            <Controller
              control={control}
              name="description_copyrighted_work"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.description_copyrighted_work}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="URL">
            <Controller
              control={control}
              name="url_copyrighted_work"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.url_copyrighted_work}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Type">
            <Controller
              control={control}
              name="type_copyrighted_work"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.type_copyrighted_work}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Copyright Owner Information
          </Text>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="name_copyright_owner"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.name_copyright_owner}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Address">
            <Controller
              control={control}
              name="address_copyright_owner"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.address_copyright_owner}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Retraction Information
          </Text>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="retraction_name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.retraction?.name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Date">
            <Controller
              control={control}
              name="retraction_date"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.retraction?.date} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Type">
            <Controller
              control={control}
              name="retraction_type"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.retraction?.retraction_type}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          {isSelectedOtherReason ? (
            <FormContainer label="Reason">
              <Controller
                control={control}
                name="retraction_reason"
                render={({ field: { onChange, onBlur, value } }): ReactElement => (
                  <TextField type="text" value={value ?? data.retraction?.reason} onChange={onChange} onBlur={onBlur} />
                )}
              />
            </FormContainer>
          ) : null}

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="50px"></Text>
          <FormContainer label="Note">
            <Controller
              control={control}
              name="note"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <Textarea value={value ?? data?.note} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
        </Box>
        <Stack direction="row" justifyContent="flex-end">
          <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('all-dmca')}>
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
            Update DMCA
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default DMCAInfo;
