import { Checkbox } from '@chakra-ui/react';

export type Reports = {
  index: number;
  name: string;
  date: string;
};

export const HEADING = [
  {
    name: <Checkbox bg="white" />,
    key: 'check_box',
  },
  {
    name: 'Box ID',
    key: 'box_id',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Type of account',
    key: 'type_of_account',
  },
  {
    name: 'Status',
    key: 'status',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const PORTAL_HEADING = [
  {
    name: <Checkbox bg="white" />,
    key: 'check_box',
  },
  {
    name: 'Portal Name',
    key: 'portal_name',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Type of account',
    key: 'type_of_account',
  },
  {
    name: 'Status',
    key: 'status',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const MERCHANT_HEADING = [
  {
    name: <Checkbox bg="white" />,
    key: 'check_box',
  },
  {
    name: 'Store Name',
    key: 'store_name',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Category',
    key: 'category',
  },
  {
    name: 'Status',
    key: 'status',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const accountType = ['User', 'Content Creator', 'Merchant', 'Advertiser'];

export const accountStatus = ['Active', 'Inactive', 'Ban User', 'Ban Box'];

export const PORTAL_REPORTS_DATA: Reports[] = [
  {
    index: 1,
    name: 'Nudity',
    date: '19/05/2022',
  },
  {
    index: 2,
    name: 'Nudity',
    date: '19/05/2022',
  },
  {
    index: 3,
    name: 'Nudity',
    date: '19/05/2022',
  },
];

export const PRODUCT_REPORTS_DATA: Reports[] = [
  {
    index: 1,
    name: 'Wrong Category',
    date: '19/05/2022',
  },
  {
    index: 2,
    name: 'Inappropriate',
    date: '19/05/2022',
  },
];

export const typeOfPages = ['Portal', 'Content'];
