import { Box, FormControl, FormLabel, Image, Stack, Switch, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import TextField from '@components/TextField';
import { FC, ReactElement, useEffect } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import { Controller, useFormContext } from 'react-hook-form';

const EditStreamInfo: FC<{ data?: any; noAds?: any; setNoAds?: any }> = ({ data, noAds, setNoAds }) => {
  const { control } = useFormContext();

  useEffect(() => {
    setNoAds(data?.no_ads);
  }, data);

  const fallbackImgSrc = 'https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg';

  return (
    <Stack m="30px" spacing="5em">
      <Box>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Stream Name" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="name"
                value={value ?? data?.name}
                onBlur={onBlur}
                canCopy
                copyData={data?.name}
              />
            </FormContainer>
          )}
        />
        <Controller
          control={control}
          name="steamer"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Streamer" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="steamer"
                value={value ?? data?.streamer}
                onBlur={onBlur}
                canCopy
                copyData={data?.streamer}
              />
            </FormContainer>
          )}
        />
        <Controller
          control={control}
          name="stream_id"
          render={({ field: { onChange, value, onBlur }, fieldState: { error } }): ReactElement => (
            <FormContainer label="Stream ID" errorMessage={error?.message ?? ''}>
              <TextField
                onChange={onChange}
                name="stream_id"
                value={value ?? data?.stream_id}
                onBlur={onBlur}
                canCopy
                copyData={data?.stream_id}
              />
            </FormContainer>
          )}
        />

        <Text fontSize="20px" fontWeight={600} lineHeight="1rem" mb="5" mt="7">
          No Ads
        </Text>

        <FormControl display="flex" alignItems="left">
          <FormLabel htmlFor="no_ads" mb="0">
            No
          </FormLabel>
          <Switch id="no_ads" onChange={(): void => setNoAds(!noAds)} isChecked={noAds} size="lg" />
          <FormLabel htmlFor="no_ads" mb="0" ml="3">
            Yes
          </FormLabel>
        </FormControl>

        <Text fontSize="15px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
          Web Watcher: {data?.statistic?.totalWebRTCWatchersCount}
        </Text>

        <Text fontSize="15px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
          RTMP Watcher: {data?.statistic?.totalRTMPWatchersCount}
        </Text>

        <Text fontSize="15px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
          DASH Watcher: {data?.statistic?.totalDASHWatchersCount}
        </Text>

        <Text fontSize="15px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
          HLS Watcher: {data?.statistic?.totalHLSWatchersCount}
        </Text>

        <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
          Thumbnail
        </Text>
        <Image src={data?.thumbnail} width="250px" height="250px" fallbackSrc={fallbackImgSrc} />

        <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="30px">
          Stream
        </Text>
        <iframe width="100%" height="450" allowFullScreen src={data?.web_stream_url}></iframe>
      </Box>
    </Stack>
  );
};

export default EditStreamInfo;
