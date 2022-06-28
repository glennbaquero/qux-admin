import { Box } from '@chakra-ui/react';
import AdminTable from '@components/AdminTable';
import TableController from '@components/TableController';
import { FC } from 'react';

export type DefaultData = {
  boxId: string;
  username: string;
  typeOfAccount: string;
  status: string;
};

const AllUsers: FC = () => {
  const tableRow = ['Box ID', 'Username', 'Type of Account', 'Status', 'Action'];
  const data = [
    {
      boxId: '0012-3456-789',
      username: 'jgalvez@guxtech.com',
      typeOfAccount: 'User',
      status: 'Active',
    },
  ];
  return (
    <>
      <Box mx="33px" w="100vw">
        <TableController name="user" />
        <AdminTable tableRow={tableRow} data={data} />
      </Box>
    </>
  );
};

export default AllUsers;
