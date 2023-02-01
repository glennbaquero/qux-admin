import { Box, Button, Link, Menu, MenuButton, MenuItem, MenuList, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FETCH_DMCA_SELECTIONS } from 'constants/api';
// import useUpdateModal from '@store/useUpdateModal';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useQuery } from 'react-query';
import { DMCAInfoProps } from 'types/typing';

const InfringementInfo: FC<{ data?: DMCAInfoProps }> = ({ data }) => {
  // const { setTitleAndContent, setVisible } = useUpdateModal((e) => ({
  //   setTitleAndContent: e.setTitleAndContent,
  //   setVisible: e.setVisible,
  // }));
  const { control } = useFormContext();
  const portalSelected = data?.portal;
  const fetchData = useQuery('fetchData', FETCH_DMCA_SELECTIONS);

  return (
    <Box bg="gray.600" w="540px" mb="2rem" mr="24px" borderRadius="10px">
      <Stack m="30px">
        <Box>
          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Portal Information
          </Text>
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
            Infringing Material Information
          </Text>
          <FormContainer label="Title">
            <Controller
              control={control}
              name="title_infringing_material"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.title_infringing_material}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Description">
            <Controller
              control={control}
              name="description_infringing_material"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.description_infringing_material}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="URL">
            <Controller
              control={control}
              name="url_infringing_material"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.url_infringing_material}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Type">
            <Controller
              control={control}
              name="type_infringing_material"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.type_infringing_material}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Infringer Information
          </Text>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="infringer_name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.infringer_name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Email">
            <Controller
              control={control}
              name="infringer_email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.infringer_email} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone Number">
            <Controller
              control={control}
              name="infringer_phone_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.infringer_phone_number}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Address">
            <Controller
              control={control}
              name="infringer_address"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.infringer_address} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Counter Notice Information
          </Text>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="counter_notice_name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.counter_notice?.name}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Email">
            <Controller
              control={control}
              name="counter_notice_email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.counter_notice?.email}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone Number">
            <Controller
              control={control}
              name="counter_notice_phone_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.counter_notice?.phone_number}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Address">
            <Controller
              control={control}
              name="counter_notice_address"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.counter_notice?.address}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Date">
            <Controller
              control={control}
              name="counter_notice_date"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.counter_notice?.date}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Court Order Information
          </Text>
          <FormContainer label="Name">
            <Controller
              control={control}
              name="court_order_name"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.court_order?.name} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Email">
            <Controller
              control={control}
              name="court_order_email"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.court_order?.email} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <FormContainer label="Phone Number">
            <Controller
              control={control}
              name="court_order_phone_number"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.court_order?.phone_number}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Address">
            <Controller
              control={control}
              name="court_order_address"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField
                  type="text"
                  value={value ?? data?.court_order?.address}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
          <FormContainer label="Date">
            <Controller
              control={control}
              name="court_order_date"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.court_order?.date} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>
          <Link href={data?.court_order?.file}>View Court Order File</Link>
        </Box>
      </Stack>
    </Box>
  );
};

export default InfringementInfo;
