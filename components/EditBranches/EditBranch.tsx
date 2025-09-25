import { Flex, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useById from '@store/useById';
import axios from 'axios';
import { FETCH_BRANCH_ID, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import { FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';
import BranchInfo from './BranchInfo';

const EditBranch: FC = () => {
  const branchId = useById((e) => e.id);
  const { data } = useQuery(['branchById', branchId], FETCH_BRANCH_ID, errorHandler);

  const { mutate } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/store/branch/${branchId}`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        // setCurrentNav('all-store-categories');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const [zip, setZip] = useState(data?.data?.zip);
  const [cutOffMonday, setCutOffMonday] = useState(data?.data?.cut_off_hours['Monday']);
  const [cutOffTuesday, setCutOffTuesday] = useState(data?.data?.cut_off_hours['Tuesday']);
  const [cutOffWednesday, setCutOffWednesday] = useState(data?.data?.cut_off_hours['Wednesday']);
  const [cutOffThursday, setCutOffThursday] = useState(data?.data?.cut_off_hours['Thursday']);
  const [cutOffFriday, setCutOffFriday] = useState(data?.data?.cut_off_hours['Friday']);
  const [cutOffSaturday, setCutOffSaturday] = useState(data?.data?.cut_off_hours['Saturday']);
  const [cutOffSunday, setCutOffSunday] = useState(data?.data?.cut_off_hours['Sunday']);

  const [deliveryFee, setDeliveryFee] = useState(data?.data?.delivery_fee);

  const [shopHoursMondayFrom, setShopHoursMondayFrom] = useState(data?.data?.shop_hours['Monday']?.from);
  const [shopHoursTuesdayFrom, setShopHoursTuesdayFrom] = useState(data?.data?.shop_hours['Tuesday']?.from);
  const [shopHoursWednesdayFrom, setShopHoursWednesdayFrom] = useState(data?.data?.shop_hours['Wednesday']?.from);
  const [shopHoursThursdayFrom, setShopHoursThursdayFrom] = useState(data?.data?.shop_hours['Thursday']?.from);
  const [shopHoursFridayFrom, setShopHoursFridayFrom] = useState(data?.data?.shop_hours['Friday']?.from);
  const [shopHoursSaturdayFrom, setShopHoursSaturdayFrom] = useState(data?.data?.shop_hours['Saturday']?.from);
  const [shopHoursSundayFrom, setShopHoursSundayFrom] = useState(data?.data?.shop_hours['Sunday']?.from);
  const [shopHoursMondayTo, setShopHoursMondayTo] = useState(data?.data?.shop_hours['Monday']?.to);
  const [shopHoursTuesdayTo, setShopHoursTuesdayTo] = useState(data?.data?.shop_hours['Tuesday']?.to);
  const [shopHoursWednesdayTo, setShopHoursWednesdayTo] = useState(data?.data?.shop_hours['Wednesday']?.to);
  const [shopHoursThursdayTo, setShopHoursThursdayTo] = useState(data?.data?.shop_hours['Thursday']?.to);
  const [shopHoursFridayTo, setShopHoursFridayTo] = useState(data?.data?.shop_hours['Friday']?.to);
  const [shopHoursSaturdayTo, setShopHoursSaturdayTo] = useState(data?.data?.shop_hours['Saturday']?.to);
  const [shopHoursSundayTo, setShopHoursSundayTo] = useState(data?.data?.shop_hours['Sunday']?.to);

  const methods = useForm();
  const { handleSubmit } = methods;
  const onSubmit = async (val): Promise<void> => {
    const formData = new FormData();

    formData.append('name', val.name ?? data?.data?.name);
    formData.append('address', val.address ?? data?.data?.address);
    formData.append('address_2', val.address_2 ?? data?.data?.address_2);
    formData.append('zip_code', val.zip_code ?? data?.data?.zip_code);
    formData.append('state', val.state ?? data?.data?.state);
    formData.append('city', val.city ?? data?.data?.city);
    formData.append('timezone', val.timezone ?? data?.data?.timezone);
    formData.append('show_cut_off_hours', val.show_cut_off_hours ?? data?.data?.show_cut_off_hours);

    const shopHours = {
      Monday: {
        from: shopHoursMondayFrom,
        to: shopHoursMondayTo,
      },
      Tuesday: {
        from: shopHoursTuesdayFrom,
        to: shopHoursTuesdayTo,
      },
      Wednesday: {
        from: shopHoursWednesdayFrom,
        to: shopHoursWednesdayTo,
      },
      Thursday: {
        from: shopHoursThursdayFrom,
        to: shopHoursThursdayTo,
      },
      Friday: {
        from: shopHoursFridayFrom,
        to: shopHoursFridayTo,
      },
      Saturday: {
        from: shopHoursSaturdayFrom,
        to: shopHoursSaturdayTo,
      },
      Sunday: {
        from: shopHoursSundayFrom,
        to: shopHoursSundayTo,
      },
    };

    const cutOffHours = {
      Monday: cutOffMonday,
      Tuesday: cutOffTuesday,
      Wednesday: cutOffWednesday,
      Thursday: cutOffThursday,
      Friday: cutOffFriday,
      Saturday: cutOffSaturday,
      Sunday: cutOffSunday,
    };

    formData.append('delivery_fee', JSON.stringify(zip));
    formData.append('zip', JSON.stringify(deliveryFee));
    formData.append('cut_off_hours', JSON.stringify(cutOffHours));
    formData.append('shop_hours', JSON.stringify(shopHours));

    mutate(formData as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
        {data?.data?.name}
      </Text>

      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex>
            <BranchInfo
              data={data?.data}
              setZip={setZip}
              zip={zip}
              setCutOffMonday={setCutOffMonday}
              setCutOffTuesday={setCutOffTuesday}
              setCutOffWednesday={setCutOffWednesday}
              setCutOffThursday={setCutOffThursday}
              setCutOffFriday={setCutOffFriday}
              setCutOffSaturday={setCutOffSaturday}
              setCutOffSunday={setCutOffSunday}
              cutOffMonday={cutOffMonday}
              cutOffTuesday={cutOffTuesday}
              cutOffWednesday={cutOffWednesday}
              cutOffThursday={cutOffThursday}
              cutOffFriday={cutOffFriday}
              cutOffSaturday={cutOffSaturday}
              cutOffSunday={cutOffSunday}
              shopHoursMondayFrom={shopHoursMondayFrom}
              shopHoursTuesdayFrom={shopHoursTuesdayFrom}
              shopHoursWednesdayFrom={shopHoursWednesdayFrom}
              shopHoursThursdayFrom={shopHoursThursdayFrom}
              shopHoursFridayFrom={shopHoursFridayFrom}
              shopHoursSaturdayFrom={shopHoursSaturdayFrom}
              shopHoursSundayFrom={shopHoursSundayFrom}
              shopHoursMondayTo={shopHoursMondayTo}
              shopHoursTuesdayTo={shopHoursTuesdayTo}
              shopHoursWednesdayTo={shopHoursWednesdayTo}
              shopHoursThursdayTo={shopHoursThursdayTo}
              shopHoursFridayTo={shopHoursFridayTo}
              shopHoursSaturdayTo={shopHoursSaturdayTo}
              shopHoursSundayTo={shopHoursSundayTo}
              setShopHoursMondayFrom={setShopHoursMondayFrom}
              setShopHoursTuesdayFrom={setShopHoursTuesdayFrom}
              setShopHoursWednesdayFrom={setShopHoursWednesdayFrom}
              setShopHoursThursdayFrom={setShopHoursThursdayFrom}
              setShopHoursFridayFrom={setShopHoursFridayFrom}
              setShopHoursSaturdayFrom={setShopHoursSaturdayFrom}
              setShopHoursSundayFrom={setShopHoursSundayFrom}
              setShopHoursMondayTo={setShopHoursMondayTo}
              setShopHoursTuesdayTo={setShopHoursTuesdayTo}
              setShopHoursWednesdayTo={setShopHoursWednesdayTo}
              setShopHoursThursdayTo={setShopHoursThursdayTo}
              setShopHoursFridayTo={setShopHoursFridayTo}
              setShopHoursSaturdayTo={setShopHoursSaturdayTo}
              setShopHoursSundayTo={setShopHoursSundayTo}
              setDeliveryFee={setDeliveryFee}
            />
          </Flex>
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default EditBranch;
