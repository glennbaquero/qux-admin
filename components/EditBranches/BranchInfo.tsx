import { Box, Button, Checkbox, Stack, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import useById from '@store/useById';
import useDeleteModal from '@store/useDeleteModal';
import useNavigation from '@store/useNavigation';
// import Image from 'next/image';
import { FC, ReactElement, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const BranchInfo: FC<{
  data?: any;
  setZip: any;
  zip: any;
  setCutOffMonday: any;
  setCutOffTuesday: any;
  setCutOffWednesday: any;
  setCutOffThursday: any;
  setCutOffFriday: any;
  setCutOffSaturday: any;
  setCutOffSunday: any;
  cutOffMonday: any;
  cutOffTuesday: any;
  cutOffWednesday: any;
  cutOffThursday: any;
  cutOffFriday: any;
  cutOffSaturday: any;
  cutOffSunday: any;
  setDeliveryFee: any;
  setShopHoursMondayFrom: any;
  setShopHoursTuesdayFrom: any;
  setShopHoursWednesdayFrom: any;
  setShopHoursThursdayFrom: any;
  setShopHoursFridayFrom: any;
  setShopHoursSaturdayFrom: any;
  setShopHoursSundayFrom: any;
  setShopHoursMondayTo: any;
  setShopHoursTuesdayTo: any;
  setShopHoursWednesdayTo: any;
  setShopHoursThursdayTo: any;
  setShopHoursFridayTo: any;
  setShopHoursSaturdayTo: any;
  setShopHoursSundayTo: any;
  shopHoursMondayFrom: any;
  shopHoursTuesdayFrom: any;
  shopHoursWednesdayFrom: any;
  shopHoursThursdayFrom: any;
  shopHoursFridayFrom: any;
  shopHoursSaturdayFrom: any;
  shopHoursSundayFrom: any;
  shopHoursMondayTo: any;
  shopHoursTuesdayTo: any;
  shopHoursWednesdayTo: any;
  shopHoursThursdayTo: any;
  shopHoursFridayTo: any;
  shopHoursSaturdayTo: any;
  shopHoursSundayTo: any;
}> = ({
  data,
  setZip,
  zip,
  setDeliveryFee,
  setCutOffMonday,
  setCutOffTuesday,
  setCutOffWednesday,
  setCutOffThursday,
  setCutOffFriday,
  setCutOffSaturday,
  setCutOffSunday,
  cutOffMonday,
  cutOffTuesday,
  cutOffWednesday,
  cutOffThursday,
  cutOffFriday,
  cutOffSaturday,
  cutOffSunday,
  setShopHoursMondayFrom,
  setShopHoursTuesdayFrom,
  setShopHoursWednesdayFrom,
  setShopHoursThursdayFrom,
  setShopHoursFridayFrom,
  setShopHoursSaturdayFrom,
  setShopHoursSundayFrom,
  setShopHoursMondayTo,
  setShopHoursTuesdayTo,
  setShopHoursWednesdayTo,
  setShopHoursThursdayTo,
  setShopHoursFridayTo,
  setShopHoursSaturdayTo,
  setShopHoursSundayTo,
  shopHoursMondayFrom,
  shopHoursTuesdayFrom,
  shopHoursWednesdayFrom,
  shopHoursThursdayFrom,
  shopHoursFridayFrom,
  shopHoursSaturdayFrom,
  shopHoursSundayFrom,
  shopHoursMondayTo,
  shopHoursTuesdayTo,
  shopHoursWednesdayTo,
  shopHoursThursdayTo,
  shopHoursFridayTo,
  shopHoursSaturdayTo,
  shopHoursSundayTo,
}) => {
  const setCurrentNav = useNavigation((state) => state.setPage);
  const { control } = useFormContext();

  const [showCutOffHours] = useState(data?.show_cut_off_hours);

  const branchId = useById((e) => e.id);
  const { setDeleteVisible, setDeleteTitleAndContent, setDeleteUrl, setDeleteNav } = useDeleteModal((e) => ({
    setDeleteVisible: e.setVisible,
    setDeleteTitleAndContent: e.setTitleAndContent,
    setDeleteUrl: e.setUrl,
    setDeleteNav: e.setNav,
  }));

  const addNewZipAndDeliveryFee = (): void => {
    setZip((data) => [...data, [1]]);
    setDeliveryFee((data) => [...data, [1]]);
  };

  const updateZip = (index: number, value: string): void => {
    setZip((prev) => prev.map((field, idx) => (idx === index ? parseInt(value, 10) : field)));
  };

  const updateDeliveryFee = (index: number, value: string): void => {
    setDeliveryFee((prev) => prev.map((field, idx) => (idx === index ? value : field)));
  };

  return (
    <Box bg="gray.600" w="665px" h="auto" mr="24px" borderRadius="10px">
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

          <FormContainer label="Address">
            <Controller
              control={control}
              name="address"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.address} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Address 2">
            <Controller
              control={control}
              name="address_2"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.address_2} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="City">
            <Controller
              control={control}
              name="city"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.city} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="State">
            <Controller
              control={control}
              name="state"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.state} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Zip Code">
            <Controller
              control={control}
              name="zip_code"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.zip_code} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Timezone">
            <Controller
              control={control}
              name="timezone"
              render={({ field: { onChange, onBlur, value } }): ReactElement => (
                <TextField type="text" value={value ?? data?.timezone} onChange={onChange} onBlur={onBlur} />
              )}
            />
          </FormContainer>

          <FormContainer label="Show Cut Off Hours">
            <Controller
              control={control}
              name="show_cut_off_hours"
              render={({ field: { onChange, value } }): ReactElement => (
                <Box my="0.45rem">
                  <Checkbox
                    isChecked={value ?? showCutOffHours}
                    value={value}
                    onChange={onChange}
                    colorScheme="green"
                  />
                </Box>
              )}
            />
          </FormContainer>

          {zip?.map((zip, key) => (
            <>
              <FormContainer label="Zip & Delivery Fee">
                <Controller
                  control={control}
                  name={'zip[' + key + ']'}
                  render={({ field: { onBlur, value } }): ReactElement => (
                    <TextField
                      type="text"
                      value={value ?? zip}
                      onChange={(e): void => updateZip(key, e.target.value)}
                      onBlur={onBlur}
                    />
                  )}
                />
                <br />
                <Controller
                  control={control}
                  name={'delivery_fee[' + key + ']'}
                  render={({ field: { onBlur, value } }): ReactElement => (
                    <TextField
                      type="text"
                      value={value ?? data?.delivery_fee[key]}
                      onChange={(e): void => updateDeliveryFee(key, e.target.value)}
                      onBlur={onBlur}
                    />
                  )}
                />
              </FormContainer>
            </>
          ))}

          <Button borderRadius="5px" variant="success" type="button" width="auto" onClick={addNewZipAndDeliveryFee}>
            +
          </Button>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Shop Hours
          </Text>

          <FormContainer label="Monday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Monday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursMondayFrom}
                  onChange={(e): void => setShopHoursMondayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Monday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursMondayTo}
                  onChange={(e): void => setShopHoursMondayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Tuesday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Tuesday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursTuesdayFrom}
                  onChange={(e): void => setShopHoursTuesdayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Tuesday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursTuesdayTo}
                  onChange={(e): void => setShopHoursTuesdayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Wednesday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Wednesday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursWednesdayFrom}
                  onChange={(e): void => setShopHoursWednesdayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Wednesday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursWednesdayTo}
                  onChange={(e): void => setShopHoursWednesdayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Thursday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Thursday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursThursdayFrom}
                  onChange={(e): void => setShopHoursThursdayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Thursday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursThursdayTo}
                  onChange={(e): void => setShopHoursThursdayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Friday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Friday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursFridayFrom}
                  onChange={(e): void => setShopHoursFridayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Friday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursFridayTo}
                  onChange={(e): void => setShopHoursFridayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Saturday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Saturday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursSaturdayFrom}
                  onChange={(e): void => setShopHoursSaturdayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Saturday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursSaturdayTo}
                  onChange={(e): void => setShopHoursSaturdayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Sunday [From - To]">
            <Controller
              control={control}
              name={"shop_hours['Sunday']['from']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursSundayFrom}
                  onChange={(e): void => setShopHoursSundayFrom(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
            <br />
            <Controller
              control={control}
              name={"shop_hours['Sunday']['to']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? shopHoursSundayTo}
                  onChange={(e): void => setShopHoursSundayTo(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
            Cut Off Hours
          </Text>

          <FormContainer label="Monday">
            <Controller
              control={control}
              name={"cut_off_hours['Monday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffMonday}
                  onChange={(e): void => setCutOffMonday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Tuesday">
            <Controller
              control={control}
              name={"cut_off_hours['Tuesday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffTuesday}
                  onChange={(e): void => setCutOffTuesday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Wednesday">
            <Controller
              control={control}
              name={"cut_off_hours['Wednesday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffWednesday}
                  onChange={(e): void => setCutOffWednesday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Thursday">
            <Controller
              control={control}
              name={"cut_off_hours['Thursday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffThursday}
                  onChange={(e): void => setCutOffThursday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Friday">
            <Controller
              control={control}
              name={"cut_off_hours['Friday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffFriday}
                  onChange={(e): void => setCutOffFriday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Saturday">
            <Controller
              control={control}
              name={"cut_off_hours['Saturday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffSaturday}
                  onChange={(e): void => setCutOffSaturday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>

          <FormContainer label="Sunday">
            <Controller
              control={control}
              name={"cut_off_hours['Sunday']"}
              render={({ field: { onBlur, value } }): ReactElement => (
                <TextField
                  type="time"
                  value={value ?? cutOffSunday}
                  onChange={(e): void => setCutOffSunday(e.target.value)}
                  onBlur={onBlur}
                />
              )}
            />
          </FormContainer>
        </Box>

        <Stack direction="row" spacing="23px" justifyContent="flex-end">
          <Button
            type="button"
            borderRadius="5px"
            variant="transparent"
            onClick={(): void => {
              setCurrentNav('all-stores');
            }}
          >
            Cancel
          </Button>
          <Button
            borderRadius="5px"
            variant="danger"
            type="button"
            onClick={(): void => {
              setDeleteVisible(true);
              setDeleteTitleAndContent(`Delete store`, `Are you sure you want to delete this Branch?`);
              setDeleteUrl(`admin/store/branch/${+branchId}/destroy`);
              setDeleteNav('all-stores');
            }}
          >
            Delete Branch
          </Button>
          <Button
            borderRadius="5px"
            variant="success"
            // onClick={(): void => {
            //   setTitleAndContent(`Update merchant Info`, `Are you sure you want to update the merchant's information`);
            //   setVisible(true);
            // }}
            type="submit"
          >
            Update Branch
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default BranchInfo;
