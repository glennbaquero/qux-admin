import { Box, Button, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import FormContainer from '@components/FormContainer';
import useById from '@store/useById';
import axios from 'axios';
import { Chart as ChartJS, registerables } from 'chart.js';
import { options } from 'constants/api';
import { statisticFilters } from 'constants/mockData';
import { STAGING_URL } from 'constants/url';
import { startCase } from 'lodash';
import Image from 'next/image';
import { FC, ReactElement, useState } from 'react';
import { Chart } from 'react-chartjs-2';
import { Controller, useFormContext } from 'react-hook-form';

const AdsStatistic: FC<{ data: any; statistic: string; stattype: string; charttype: any; label: string }> = ({
  data,
  statistic,
  stattype,
  charttype,
  label,
}) => {
  ChartJS.register(...registerables);

  const { control } = useFormContext();

  const adsId = useById((e) => e.id);

  const [chartData, setChartData] = useState(data);

  const filterHandleChange = (filter): void => {
    axios
      .get(`${STAGING_URL}/admin/advertisers/${adsId}/show?${stattype}_filter=${filter}`, options)
      .then((response) => {
        setChartData(response.data.data[`${statistic}`]);
      });
  };

  const labels = chartData?.map((row) => row?.labels);
  const chartOptions = {
    responsive: true,
    legend: {
      display: false,
    },
  };

  const datachart = {
    labels,
    datasets: [
      {
        label: '',
        data: chartData?.map((row) => row?.total_ad_views),
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  return (
    <Box mt="1rem">
      <Text fontSize="18px" fontWeight={600} lineHeight="1rem">
        {label}
      </Text>

      <Controller
        control={control}
        name={stattype}
        // rules={{ required: 'Filter is required' }}
        render={({ field: { onChange, value }, fieldState: { error } }): ReactElement => (
          <FormContainer label="Filter" errorMessage={error?.message ?? ''}>
            <Menu>
              <MenuButton
                as={Button}
                w="15.5rem"
                variant="transparent"
                rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
              >
                {startCase(value)}
              </MenuButton>
              <MenuList color="black">
                {statisticFilters.map((filter) => (
                  <>
                    <MenuItem
                      _hover={{ bg: 'blue.200', color: 'white' }}
                      onClick={(): void => onChange(filter, filterHandleChange(filter))}
                    >
                      {startCase(filter)}
                    </MenuItem>
                  </>
                ))}
              </MenuList>
            </Menu>
          </FormContainer>
        )}
      />
      <Box>
        <Chart type={charttype} options={chartOptions} data={datachart} />
      </Box>
    </Box>
  );
};

export default AdsStatistic;
