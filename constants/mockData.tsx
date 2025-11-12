/* eslint-disable @typescript-eslint/no-explicit-any */
import { Checkbox } from '@chakra-ui/react';
import React from 'react';
export type Reports = string[];

export const HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Full Name',
    key: 'fullname',
  },
  {
    name: 'Username',
    key: 'username',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'On-Hold Amount',
    key: 'onhold_amount_in_wallet',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const REFERRAL_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Referrer Email',
    key: 'email',
  },
  {
    name: 'Code',
    key: 'code',
  },
  {
    name: 'Total referral',
    key: 'total',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const SUBSCRIBER_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Subscription',
    key: 'subscription',
  },
  {
    name: 'Status',
    key: 'status',
  },
  {
    name: 'Total Days',
    key: 'total_days',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const CORPORATE_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Fullname',
    key: 'fullname',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Corporation Name',
    key: 'corporation_name',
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

export const STREAM_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Stream ID',
    key: 'stream_id',
  },
  {
    name: 'Stream Name',
    key: 'name',
  },
  {
    name: 'Streamer',
    key: 'streamer',
  },
  {
    name: 'RTMP Watcher',
    key: 'rtmp_watcher',
  },
  {
    name: 'Web Watcher',
    key: 'web_watcher',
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

export const STREAM_ACHIEVEMENT_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Section',
    key: 'section_formatted',
  },
  {
    name: 'Type',
    key: 'type_formatted',
  },
  {
    name: 'Total Requirements',
    key: 'total_achievement_count',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const NOTIFICATION_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Notification',
    key: 'notification',
  },
  {
    name: 'Subject',
    key: 'subject',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Sent at',
    key: 'created_at',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const PORTAL_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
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
    name: 'Total Views',
    key: 'total_views',
  },
  {
    name: 'Status',
    key: 'status',
  },
  {
    name: 'Youtube Link',
    key: 'youtube_link',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const REPORT_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Reported By',
    key: 'reported_by',
  },
  {
    name: 'Room ID',
    key: 'room_id',
  },
  {
    name: 'Category',
    key: 'category',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const VIEWER_HEADING = (): any => [
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Date',
    key: 'date',
  },
  {
    name: 'Watch Count Per Day',
    key: 'watch_count',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const AFFILIATE_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'User',
    key: 'user',
  },
  {
    name: 'Code',
    key: 'code',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const BILLERS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Corporate Name',
    key: 'corporate_name',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const AFFILIATE_CODE_ORDER_HEADING = (): any => [
  {
    name: 'Date',
    key: 'order_created_date',
  },
  {
    name: 'Order',
    key: 'reference_number',
  },
  {
    name: 'Total',
    key: 'original_total_amount',
  },
  {
    name: 'Customer',
    key: 'customer',
  },
  {
    name: 'Commission',
    key: 'commission',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];
export const MERCHANT_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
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
    name: 'Rating',
    key: 'rating',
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

export const ORDERS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'User',
    key: 'fullname',
  },
  {
    name: 'Merchant Store',
    key: 'merchant',
  },
  {
    name: 'Reference #',
    key: 'reference_number',
  },
  {
    name: 'Product',
    key: 'product_name',
  },
  {
    name: 'Amount',
    key: 'amount',
  },
  {
    name: 'Status',
    key: 'recurring_payment_status',
  },
  {
    name: 'Ordered Date',
    key: 'created_at',
  },
  {
    name: 'Payment Type',
    key: 'payment_method',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const BANNERS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Page',
    key: 'page',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'Start Date',
    key: 'formatted_start_date',
  },
  {
    name: 'End Date',
    key: 'formatted_end_date',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const ENCRYPTED_PAGE_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Page ID',
    key: 'page_id',
  },
  {
    name: 'URL',
    key: 'main_url',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const WEBSTORE_ORDERS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'User',
    key: 'fullname',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Reference #',
    key: 'reference_number',
  },
  {
    name: 'Product',
    key: 'product_name',
  },
  {
    name: 'Amount',
    key: 'amount',
  },
  {
    name: 'Cycle',
    key: 'recurring_type',
  },
  {
    name: 'Status',
    key: 'recurring_payment_status',
  },
  {
    name: 'Ordered Date',
    key: 'created_at',
  },
  {
    name: 'Payment Date',
    key: 'next_recurring_payment',
  },
  {
    name: 'Payment Type',
    key: 'payment_method',
  },
  {
    name: 'ACH FILE URL',
    key: 'ach_file_url',
  },
  {
    name: 'Auth Code',
    key: 'auth_code',
  },
  {
    name: 'ShipStation Order ID',
    key: 'shipstation_order_id',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const CARDS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'Value',
    key: 'value',
  },
  {
    name: 'Creator',
    key: 'creator',
  },
  {
    name: 'Date Created',
    key: 'date_created',
  },
  {
    name: 'Active On',
    key: 'formatted_active_on',
  },
  {
    name: 'Expiration Date',
    key: 'formatted_expiration_date',
  },
  {
    name: 'Active Status',
    key: 'active',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const LOGS_HEADING = (): any => [
  {
    name: 'ENV',
    key: 'env',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'Timestamp',
    key: 'timestamp',
  },
  {
    name: 'Message',
    key: 'message',
  },
];

export const REMOTE_EVENT_HEADING = (): any => [
  {
    name: 'User',
    key: 'user',
  },
  {
    name: 'Key',
    key: 'key',
  },
  {
    name: 'Location',
    key: 'location',
  },
  {
    name: 'Event',
    key: 'event',
  },
];

export const AGREEMENT_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'Version',
    key: 'version',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const HSADEBIT_CARDS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'Account Number',
    key: 'account_number',
  },
  {
    name: 'Creator',
    key: 'creator',
  },
  {
    name: 'Expiration Date',
    key: 'formatted_expiration_date',
  },
  {
    name: 'Status',
    key: 'active',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const STORE_CATEGORIES_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Display',
    key: 'display',
  },
  {
    name: 'Image',
    key: 'has_image',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const WITHDRAWS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'User',
    key: 'user',
  },
  {
    name: 'Token Receive/Deducted in User Wallet',
    key: 'token_amount',
  },
  {
    name: 'Qux Fee',
    key: 'percentage',
  },
  {
    name: 'ACH Total Amount',
    key: 'total_purchase_withdraw_without_fee',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'ACH File',
    key: 'ach_file_name',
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

export const SSN_INFO_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'First Name',
    key: 'first_name',
  },
  {
    name: 'Last Name',
    key: 'last_name',
  },
  {
    name: 'SSN',
    key: 'ssn',
  },
  {
    name: 'Type',
    key: 'type',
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

export const PRODUCTS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Weight',
    key: 'weight_with_unit',
  },
  {
    name: 'Shipping Fee',
    key: 'shipping_fixed',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const STORE_BRANCH_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Address',
    key: 'address',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const SKU_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'SKU',
    key: 'sku',
  },
  {
    name: 'Price',
    key: 'price',
  },
  {
    name: 'Stocks',
    key: 'stocks',
  },
  {
    name: 'Rating',
    key: 'rating',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const ADS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Campaign ID',
    key: 'campaign_id',
  },
  {
    name: 'Campaign Name',
    key: 'name',
  },
  {
    name: 'Email',
    key: 'email',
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

export const CHANNELS_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Visibility',
    key: 'visible',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const KEYVAULT_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'ID',
    key: 'id',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Stock',
    key: 'stock',
  },
  {
    name: 'Price',
    key: 'price',
  },
  {
    name: 'Seller',
    key: 'seller',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const ACH_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'ID',
    key: 'id',
  },
  {
    name: 'Fullname',
    key: 'name',
  },
  {
    name: 'Status',
    key: 'status',
  },
  {
    name: 'Type',
    key: 'type',
  },
  {
    name: 'Order Ref. # / Token Amount',
    key: 'order_reference_number',
  },
  {
    name: 'Percentage',
    key: 'percentage',
  },
  {
    name: 'Total Purchase/Redeem',
    key: 'total_purchase_withdraw_without_fee',
  },
  {
    name: 'Transaction Date',
    key: 'transaction_date',
  },
  {
    name: 'Source',
    key: 'source',
  },
  {
    name: 'Redeem By Admin',
    key: 'redeem_by_admin',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const DMCA_HEADING = (onClick: (e: React.ChangeEvent<HTMLInputElement>) => void): any => [
  {
    name: <Checkbox bg="white" onChange={onClick} />,
    key: 'check_box',
  },
  {
    name: 'Case ID',
    key: 'id',
  },
  {
    name: 'Email',
    key: 'email',
  },
  {
    name: 'Name',
    key: 'name',
  },
  {
    name: 'Case Status',
    key: 'formatted_case_status',
  },
  {
    name: 'Action',
    key: 'actions',
  },
];

export const accountType = ['user', 'content_creator', 'merchant', 'advertiser', 'purchaser', 'partners'];
export const newAccountType = [
  {
    name: 'Content Creator',
    id: 'content_creator',
  },
  {
    name: 'Merchant',
    id: 'merchant',
  },
  {
    name: 'Advertiser',
    id: 'advertiser',
  },
  {
    name: 'Purchaser',
    id: 'purchaser',
  },
  {
    name: 'Partners',
    id: 'partners',
  },
  {
    name: 'Qux Pay',
    id: 'qux-pay',
  },
  {
    name: 'Organization',
    id: 'organization',
  },
  {
    name: 'QUX Corporate',
    id: 'corporate',
  },
  {
    name: 'QUX Merchant Plus',
    id: 'qux-merchant-plus',
  },
];

export const status = [
  {
    name: 'Approve',
    key: 'approved',
  },
  {
    name: 'Reject',
    key: 'rejected',
  },
];

export const accountStatus = ['Active', 'Inactive'];
export const customFormFieldTypes = ['Upload', 'Text', 'Checkbox'];
export const affiliateStatus = ['Approve', 'Reject'];
export const boxStatus = ['Active', 'Ban'];

export const PORTAL_REPORTS_DATA: Reports = ['Nudity: 19/05/2022', 'Nudity: 19/05/2022', 'Nudity: 19/05/2022'];

export const PRODUCT_REPORTS_DATA: Reports = ['Wrong Category: 19/05/2022', 'Inappropriate: 19/05/2022'];

export const achStatus = [
  {
    name: 'All',
    key: '',
  },
  {
    name: 'Pending',
    key: 'pending',
  },
  {
    name: 'Approved',
    key: 'Approved',
  },
  {
    name: 'Test Order',
    key: 'Test Order',
  },
];
export const typeOfPages = ['Portal', 'Content'];
export const caseStatus = ['investigation', 'found', 'investigation_counter', 'court_removed', 'removed'];
export const bannerPage = ['home', 'creators', 'enterprise', 'live tv', 'shop', 'affiliate', 'faq'];
export const orderStatus = ['unfulfilled', 'processing', 'paid', 'completed', 'delivered', 'cancelled'];
export const packageDealTypes = [
  {
    label: 'Monthly & Yearly',
    id: 'monthly_yearly',
  },
  {
    label: 'Monthly',
    id: 'monthly',
  },
  {
    label: 'Yearly',
    id: 'yearly',
  },
];

export const orderTableStatus = [
  {
    name: 'Unfulfilled',
    key: 'unfulfilled',
  },
  {
    name: 'Processing',
    key: 'processing',
  },
  {
    name: 'Paid',
    key: 'paid',
  },
  {
    name: 'Completed',
    key: 'completed',
  },
  {
    name: 'Delivered',
    key: 'delivered',
  },
  {
    name: 'Cancelled',
    key: 'cancelled',
  },
];

export const ssOrderStatus = [
  {
    name: 'Awaiting Payment',
    key: 'awaiting_payment',
  },
  {
    name: 'Awaiting Shipment',
    key: 'awaiting_shipment',
  },
  {
    name: 'Shipped',
    key: 'shipped',
  },
  {
    name: 'On Hold',
    key: 'on_hold',
  },
  {
    name: 'Cancelled',
    key: 'cancelled',
  },
  {
    name: 'Pending Fulfillment',
    key: 'pending_fulfillment',
  },
];

export const pages = [
  {
    name: 'Home',
    key: 'home',
  },
  {
    name: 'Creators',
    key: 'creators',
  },
  {
    name: 'Enterprise',
    key: 'enterprise',
  },
  {
    name: 'LiveTV',
    key: 'live tv',
  },
  {
    name: 'Shop',
    key: 'shop',
  },
  {
    name: 'Affiliate',
    key: 'affiliate',
  },
  {
    name: 'FAQ',
    key: 'faq',
  },
];

export const bannerTypes = [
  {
    name: 'Web',
    key: 'background',
  },
  {
    name: 'Mobile',
    key: 'background-mobile',
  },
];

export const cardType = [
  {
    name: 'All',
    key: 'all',
  },
  {
    name: 'Debit',
    key: 'debit',
  },
  {
    name: 'HSA',
    key: 'hsa',
  },
];

export const dmcaRetractionTypes = [
  'The material in question is not copyrighted',
  'The use of the material is considered fair use',
  'I am not the rights holder of the copyrighted material',
  'I have come to an amicable resolution of the dispute with the individual I had filed the copyright infringement claim against',
  'Other reason',
];

export const statisticFilters = ['day', 'monthly', 'yearly'];
export const weightUnitTypes = ['ounces', 'pounds', 'grams'];
export const subscriptionStatusMWare = [
  {
    name: 'Active',
    key: 'Active',
  },
  {
    name: 'Disabled',
    key: 'Disabled',
  },
  {
    name: 'Expired',
    key: 'Expired',
  },
];
export const quxProductTypes = [
  {
    name: 'Physical',
    categories: [
      {
        name: 'Hardware',
      },
      {
        name: 'Remote',
      },
      {
        name: 'TV',
      },
    ],
    has_weight: true,
    has_shipping_fee: true,
    recurring: false,
  },
  {
    name: 'Digital',
    categories: [
      {
        name: 'TV',
      },
      {
        name: 'Subscription',
      },
    ],
    has_weight: false,
    has_shipping_fee: false,
    recurring: true,
  },
];

export const ratings = [
  {
    name: 'Y',
    key: 1,
  },
  {
    name: 'Y7',
    key: 2,
  },
  {
    name: 'G',
    key: 3,
  },
  {
    name: 'PG',
    key: 4,
  },
  {
    name: 'PG14',
    key: 5,
  },
  {
    name: 'MA',
    key: 6,
  },
  {
    name: 'FS',
    key: 7,
  },
  {
    name: '?',
    key: 8,
  },
  {
    name: 'X',
    key: 9,
  },
];

export const agreementsType = [
  {
    name: 'App Agreement',
    key: 'app_agreement',
  },
  {
    name: 'App Developer',
    key: 'app_developer',
  },
  {
    name: 'Content Creator',
    key: 'content_creator',
  },
  {
    name: 'Merchant',
    key: 'merchant',
  },
];

export const streamAchievementTypes = [
  {
    name: 'Viewers',
    key: 'viewers',
  },
  {
    name: 'Subscribers',
    key: 'subscriptions',
  },
  {
    name: 'Goal',
    key: 'count',
  },
];

export const streamAchievementSections = [
  {
    name: 'Badge',
    key: 'badge',
  },
  {
    name: 'Emoji',
    key: 'emoji',
  },
];
