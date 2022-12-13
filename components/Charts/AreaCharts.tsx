import { Box, Button, Flex, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import useDayMonth from '@store/useDayMonth';
import { startCase } from 'lodash';
import Image from 'next/image';
import { FC } from 'react';
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartResponseType } from 'types/typing';

interface Props {
  data: ChartResponseType;
  label: string;
  value: string;
}

const AreaCharts: FC<Props> = ({ data, label, value }) => {
  const { setValue, setFilter } = useDayMonth((e) => ({
    setValue: e.setValue,
    setFilter: e.setFilter,
  }));

  return (
    <Box p="8" bg="GrayText" borderRadius="2xl">
      <Box bg="#231F1F" p="4" borderRadius="xl">
        <Flex justifyContent="space-between" alignItems="center">
          <Text fontSize="24px" lineHeight="1.5rem" fontWeight={500} mt="24px" mb="14px">
            {startCase(label)}
          </Text>
          <Menu>
            <MenuButton
              as={Button}
              variant="transparent"
              rightIcon={<Image src="/images/polygon-up.png" alt="dropdown" width="15px" height="12px" />}
            >
              Select Type
            </MenuButton>
            <MenuList color="black">
              {[
                { label: 'yearly', value: 'year' },
                { label: 'monthly', value: 'month' },
                { label: 'daily', value: 'day' },
              ].map((type) => (
                <>
                  <MenuItem
                    _hover={{ bg: 'blue.200', color: 'white' }}
                    onClick={(): void => {
                      setFilter(type.label);
                      setValue(type.value);
                    }}
                  >
                    {startCase(type.label)}
                  </MenuItem>
                </>
              ))}
            </MenuList>
          </Menu>
        </Flex>

        <AreaChart
          width={680}
          height={300}
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          style={{ background: 'white' }}
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="40%" stopColor="#45a8f1" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#45a8f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey={value} />
          <YAxis dataKey={label} domain={[0, 'auto']} />
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey={label}
            stroke="#45a8f1"
            fillOpacity={1}
            fill="url(#colorUv)"
            name={startCase(label)}
          />
        </AreaChart>
      </Box>
    </Box>
  );
};

export default AreaCharts;
