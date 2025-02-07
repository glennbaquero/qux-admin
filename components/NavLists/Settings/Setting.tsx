/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, FormControl, FormLabel, Stack, Switch, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import PageContainer from '@components/PageContainer';
import TextField from '@components/TextField';
import useNavigation from '@store/useNavigation';
import axios from 'axios';
import { FETCH_SETTINGS, options } from 'constants/api';
import { STAGING_URL } from 'constants/url';
import _ from 'lodash';
import { FC, ReactElement, useEffect, useState } from 'react';
import { Controller, FieldValues, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useMutation, useQuery } from 'react-query';
import errorHandler from 'utils/errorHandler';
import { toast } from 'utils/toast';

const Setting: FC = () => {
  const methods = useForm();
  const setNav = useNavigation((e) => e.setPage);
  const { handleSubmit } = methods;

  const { data: response } = useQuery(['settings'], FETCH_SETTINGS, errorHandler);

  const [videoPlayer, setVideoPlayer] = useState(response?.settings?.video_player === 'newpipe' ? true : false);
  const [passwordOnPurchase, setPasswordOnPurchase] = useState(response?.settings?.required_password_onpurchase);
  const [passwordOnProfile, setPasswordOnProfile] = useState(response?.settings?.required_password_onprofile);
  const [showStore, setShowStore] = useState(response?.settings?.show_store);
  const [checkoutPayment, setCheckoutPayment] = useState(
    response?.settings?.checkout_payment == 'reverepayment' ? true : false
  );
  const [apiKey, setApiKey] = useState(response?.settings?.api_key);
  const [secretKey, setSecretKey] = useState(response?.settings?.secret_key);

  const [ccDailyLimit, setCcDailyLimit] = useState(response?.settings?.secret_key);

  const video_player = videoPlayer ? 'newpipe' : 'skytube';
  const checkout_payment = checkoutPayment ? 'reverepayment' : 'authorizenet';

  useEffect(() => {
    setApiKey(response?.settings?.api_key);
    setCcDailyLimit(response?.settings?.cc_daily_limit);
    setSecretKey(response?.settings?.secret_key);
    setVideoPlayer(response?.settings?.video_player === 'newpipe' ? true : false);
    setPasswordOnPurchase(response?.settings?.required_password_onpurchase);
    setShowStore(response?.settings?.show_store);
    setCheckoutPayment(response?.settings?.checkout_payment === 'reverepayment' ? true : false);
  }, response?.settings);

  const { mutate, isLoading } = useMutation(
    (variable) => axios.post(`${STAGING_URL}/admin/app/update/settings`, variable, options),
    {
      onSuccess: ({ data }) => {
        toast(`Successfully ${data.status.message}`);
        setNav('setting');
      },
      onError: ({ response }: any) => {
        toast(response?.data?.message, { status: 'error' });
      },
    }
  );

  const onSubmit: SubmitHandler<FieldValues> = async (): Promise<void> => {
    await mutate({
      video_player: video_player,
      required_password_onpurchase: passwordOnPurchase,
      required_password_onprofile: passwordOnProfile,
      show_store: showStore,
      checkout_payment: checkout_payment,
      api_key: apiKey,
      secret_key: secretKey,
      cc_daily_limit: ccDailyLimit,
    } as any);
  };

  return (
    <PageContainer>
      <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
        Settings
      </Text>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {_.isEmpty(response?.settings) ? (
            'Loading'
          ) : (
            <Box w="540px" mb="2rem" mr="24px">
              <Stack m="30px">
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="2px">
                  Credit Card Daily Limit (Token Purchase)
                </Text>

                <Controller
                  name="cc_daily_limit"
                  render={({ field: { onBlur, value } }): ReactElement => (
                    <TextField
                      type="text"
                      value={value}
                      onChange={(e): void => setCcDailyLimit(e.target.value)}
                      onBlur={onBlur}
                    />
                  )}
                />

                <Text fontSize="20px" fontWeight={600} lineHeight="1rem" mt="5">
                  Video Player
                </Text>

                <FormControl display="flex" alignItems="left">
                  <FormLabel htmlFor="video_player" mb="0">
                    Skytube
                  </FormLabel>
                  <Switch
                    id="video_player"
                    onChange={(): void => setVideoPlayer(!videoPlayer)}
                    isChecked={videoPlayer}
                    size="lg"
                  />
                  <FormLabel htmlFor="video_player" mb="0" ml="3">
                    Newpipe
                  </FormLabel>
                </FormControl>

                <Text fontSize="20px" fontWeight={600} lineHeight="1rem" mb="5" mt="7">
                  Required Password On Purchase
                </Text>

                <FormControl display="flex" alignItems="left">
                  <FormLabel htmlFor="required_password_onpurchase" mb="0">
                    No
                  </FormLabel>
                  <Switch
                    id="required_password_onpurchase"
                    onChange={(): void => setPasswordOnPurchase(!passwordOnPurchase)}
                    isChecked={passwordOnPurchase}
                    size="lg"
                  />
                  <FormLabel htmlFor="required_password_onpurchase" mb="0" ml="3">
                    Yes
                  </FormLabel>
                </FormControl>

                <Text fontSize="20px" fontWeight={600} lineHeight="1rem" mb="5" mt="7">
                  Required Password On Profile
                </Text>

                <FormControl display="flex" alignItems="left">
                  <FormLabel htmlFor="required_password_onprofile" mb="0">
                    No
                  </FormLabel>
                  <Switch
                    id="required_password_onprofile"
                    onChange={(): void => setPasswordOnProfile(!passwordOnProfile)}
                    isChecked={passwordOnProfile}
                    size="lg"
                  />
                  <FormLabel htmlFor="required_password_onprofile" mb="0" ml="3">
                    Yes
                  </FormLabel>
                </FormControl>

                <Text fontSize="20px" fontWeight={600} lineHeight="1rem" mb="5" mt="7">
                  Show Store
                </Text>

                <FormControl display="flex" alignItems="left">
                  <FormLabel htmlFor="show_store" mb="0">
                    No
                  </FormLabel>
                  <Switch
                    id="show_store"
                    onChange={(): void => setShowStore(!showStore)}
                    isChecked={showStore}
                    size="lg"
                  />
                  <FormLabel htmlFor="show_store" mb="0" ml="3">
                    Yes
                  </FormLabel>
                </FormControl>
                {/* 
                <Text fontSize="20px" fontWeight={600} lineHeight="1rem" mb="5" mt="7">
                  Checkout Payment
                </Text> */}
                {/* <FormControl display="flex" alignItems="left">
                  <FormLabel htmlFor="checkout_payment" mb="0">
                    AuthorizeNet
                  </FormLabel>
                  <Switch
                    id="checkout_payment"
                    onChange={(): void => setCheckoutPayment(!checkoutPayment)}
                    isChecked={checkoutPayment}
                    size="lg"
                  />
                  <FormLabel htmlFor="checkout_payment" mb="0" ml="3">
                    Revere Payment
                  </FormLabel>
                </FormControl> */}
                {/* {!checkoutPayment ? (
                  <> */}
                <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
                  AuthorizeNet Keys
                </Text>
                <FormContainer label="API Key">
                  <Controller
                    name="api_key"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setApiKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>
                <FormContainer label="Secret Key">
                  <Controller
                    name="secret_key"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setSecretKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>

                <Text fontSize="18px" fontWeight={600} lineHeight="1rem" mb="40px">
                  ACH Config
                </Text>
                <FormContainer label="Company ID">
                  <Controller
                    name="company_id"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setSecretKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>
                <FormContainer label="Company Name">
                  <Controller
                    name="company_name"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setSecretKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>
                <FormContainer label="Routing Number">
                  <Controller
                    name="routing_number"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setSecretKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>
                <FormContainer label="Account Number">
                  <Controller
                    name="account_number"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setSecretKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>
                <FormContainer label="Bank Name">
                  <Controller
                    name="bank_name"
                    render={({ field: { onBlur, value } }): ReactElement => (
                      <TextField
                        type="text"
                        value={value}
                        onChange={(e): void => setSecretKey(e.target.value)}
                        onBlur={onBlur}
                      />
                    )}
                  />
                </FormContainer>
                {/* </>
                ) : (
                  ''
                )} */}
              </Stack>
            </Box>
          )}
          {_.isEmpty(response) ? (
            ''
          ) : (
            <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading}>
              Update Settings
            </Button>
          )}
        </form>
      </FormProvider>
    </PageContainer>
  );
};

export default Setting;
