import { Box, Button, Flex, Menu, MenuButton, MenuItem, MenuList, Text } from '@chakra-ui/react';
import useDayMonth from '@store/useDayMonth';
import { startCase } from 'lodash';
import Image from 'next/image';
import { FC } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartResponseType } from 'types/typing';

interface Props {
  data: ChartResponseType;
  label: string;
  name: string;
  value: string;
}

const BarCharts: FC<Props> = ({ data, label, name, value }) => {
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

        <BarChart width={680} height={300} data={data} style={{ background: 'white' }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={value} />
          <YAxis dataKey={label} domain={[0, 'auto']} />
          <Tooltip />
          <Legend />
          <Bar dataKey={label} fill="#45a8f1" name={name} />
        </BarChart>
      </Box>
    </Box>
  );
};

export default BarCharts;
