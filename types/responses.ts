/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ResponseLinks {
  url?: string;
  label: string;
  active: boolean;
}
export interface ResponseMeta {
  current_page: number;
  from: number;
  last_page: number;
  links: ResponseLinks[];
  path: string;
  per_page: number;
  to: number;
  total: number;
  meta: {
    last_page: number;
  };
}
export interface UserData {
  id: string;
  box_id: string;
  email: string;
  username: string;
  type_of_account: string;
  status: 'active' | 'banned' | 'reported';
  created_at: string;
  updated_at: string;
}
export interface LogsData {
  message: string;
  timestamp: string;
  env: string;
  type: string;
}
export interface AgreementData {
  name: string;
  content: string;
  id: string;
}
export interface BranchData {
  name: string;
  zip: object;
  delivery_fee: object;
  shop_hours: object;
  show_cut_off_hours: string | boolean;
  cut_off_hours: object;
  id: string;
  address: string;
}
export interface RemoteEventData {
  key: string;
  event: string;
  events: any;
}
export interface PortalData {
  id: string;
  portal_name: string;
  email: string;
  type_of_account: string;
  status: string;
  created_at: string;
  updated_at: string;
}
export interface AllReportData {
  id: string;
  reason: string;
  reported_by: string;
  reported_user: string;
  category: string;
  sub_category: string;
  screenshots: object;
  created_at: string;
}

export interface CardData {
  id: string;
  type: string;
  value: number;
  date_created: string;
  creator: string;
}

export interface MerchantData {
  id: string;
  store_name: string;
  category: string;
  email: string;
  username: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ProductsData {
  id: string;
  name: string;
  type: number;
  description: object;
  weight: string;
  skus: object;
  enable_free_shipping: boolean;
  shipping_fixed: number;
  taxable: boolean;
  tax: string;
  store_category_id: number;
  product_counts: number;
  video: string;
  images: object;
}

export interface OrdersData {
  id: string;
  reference_number: string;
  amount: number;
  user: object;
  username: string;
  address: string;
  products: object;
  tracking_number: string;
  tracking_number_service: string;
  transaction_id: string;
  status: string;
  cancel_reason: string;
  cancelled_at: string;
  created_at: string;
}

export interface BannersData {
  id: string;
  name: string;
  slug: string;
  page: string;
  type: string;
  position: string;
  start_date: string;
  end_date: string;
  multiple: string;
}

export interface StoreCategoriesData {
  id: string;
  name: string;
}

export interface BillerCategoriesData {
  id: string;
  name: string;
}

export interface WithdrawsData {
  id: string;
  ach_file_name: string;
  status: string;
  user: string;
  type: string;
  amount: number | string;
}

export interface AffiliateCodeOrderData {
  id: number;
  reference_number: string;
  original_total_amount: number;
  customer: string;
  order_created_date: number;
  commission: number;
}

export interface AffiliateCodesData {
  id: string;
  code: string;
  user: string;
  visitor_count: number;
  purchase_count: number;
  conversion: number;
  net: number;
  revenue: number;
  gross: number;
}
export interface ViewersData {
  id: string;
  analytic_id: string;
  email: string;
  date: number;
  watch_count: number;
}
export interface BillersData {
  id: string;
  name: string;
  corporate_name: string;
}
export interface AdsData {
  id: number;
  email: string;
  name: string;
  type_of_account: string;
  status: 'active' | 'banned' | 'reported';
  created_at: string;
  updated_at: string;
  uploaded_video: string;
  uploaded_image: string;
}

export interface PageData {
  id: string;
  name: string;
  type: string;
  order: number;
  created_at: string;
  updated_at: string;
}
export interface ReferralData {
  email: string;
  total: string;
  code: string;
}

export interface DMCAData {
  id: string;
  name: string;
  email: string;
  phone_number: string;
  address: string;
  title_copyrighted_work: string;
  description_copyrighted_work: string;
  url_copyrighted_work: string;
  type_copyrighted_work: string;
  name_copyright_owner: string;
  address_copyright_owner: string;
  title_infringing_material: string;
  description_infringing_material: string;
  url_infringing_material: string;
  type_infringing_material: string;
  infringer_name: string;
  infringer_email: string;
  infringer_phone_number: string;
  infringer_address: string;
  agreement_1: boolean;
  agreement_2: boolean;
  agreement_3: boolean;
  section7_agreement_1: boolean;
  section7_agreement_2: boolean;
  declaration_1: boolean;
  declaration_2: boolean;
  declaration_3: boolean;
  case_status: string;
  portal_id: number;
  portal: object;
  counter_notice: any | null;
  court_order: any | null;
  retraction: any | null;
}

export interface PageCreateData {
  id: string;
  name: string;
  type: string;
  order: number;
  created_at: string;
  updated_at: string;
  data: any;
}

export interface ACHData {
  id: string;
  name: string;
  status: string;
  created_at: string;
  updated_at: string;
}
export interface KeyVaultData {
  id: string;
  name: string;
  description: string;
  stock: string;
  short_description: string;
  price: number;
  seller: string;
}

export interface StreamData {
  id: string;
  streamer: string;
  status: string;
  stream_url: string;
  thumbnail: string;
  name: string;
  stream_id: string;
  user_id: string;
}
export interface StreamAchievementData {
  id: string;
  name: string;
  total_achievement_count: string | number;
  type: string;
  can_achieve_after: any;
  connected_achievements: any;
}
export interface NotificationData {
  id: string;
  user_id: string;
  fullname: string;
  email: string;
  created_at: string;
  type: string;
  subject: string;
  message: string;
}
export interface Users {
  data: UserData[];
  meta: ResponseMeta;
  status: any;
}
export interface Logs {
  data: LogsData[];
  meta: ResponseMeta;
}
export interface Logs {
  data: LogsData[];
  meta: ResponseMeta;
}
export interface Portals {
  data: PortalData[];
  meta: ResponseMeta;
}
export interface Cards {
  data: CardData[];
  meta: ResponseMeta;
}

export interface Merchant {
  data: MerchantData[];
  meta: ResponseMeta;
}

export interface Ads {
  data: AdsData[];
  meta: ResponseMeta;
}

export interface Page {
  data: PageData[];
  meta: ResponseMeta;
}

export interface DMCA {
  data: DMCAData[];
  meta: ResponseMeta;
}

export interface ACH {
  data: ACHData[];
  meta: ResponseMeta;
}

export interface PageCreate {
  forEach(arg0: (_data: any, key: any) => void): unknown;
  data: PageCreateData[];
  meta: ResponseMeta;
}

export interface Orders {
  data: OrdersData[];
  meta: ResponseMeta;
}

export interface StoreCategories {
  data: StoreCategoriesData[];
  meta: ResponseMeta;
}

export interface Banners {
  data: BannersData[];
  meta: ResponseMeta;
}

export interface Streams {
  data: StreamData[];
  meta: ResponseMeta;
}
export interface StreamAchievements {
  data: StreamAchievementData[];
  meta: ResponseMeta;
}
export interface Notifications {
  data: NotificationData[];
  meta: ResponseMeta;
}
export interface BillerCategories {
  data: BillerCategoriesData[];
  meta: ResponseMeta;
}

export interface Withdraws {
  data: WithdrawsData[];
  meta: ResponseMeta;
}

export interface Products {
  data: ProductsData[];
  meta: ResponseMeta;
}

export interface Affiliates {
  data: AffiliateCodesData[];
  meta: ResponseMeta;
  status: any;
}

export interface AffiliateCodeOrders {
  data: AffiliateCodeOrderData[];
  meta: ResponseMeta;
}
export interface Agreements {
  data: AgreementData[];
  meta: ResponseMeta;
}

export interface Referrals {
  data: ReferralData[];
  meta: ResponseMeta;
}
export interface RemoteEvents {
  data: RemoteEventData[];
  meta: ResponseMeta;
}
export interface Viewers {
  data: ViewersData[];
  meta: ResponseMeta;
}
export interface Billers {
  data: BillersData[];
  meta: ResponseMeta;
}
export interface KeyAndVaults {
  data: KeyVaultData[];
  meta: ResponseMeta;
}
export interface Branch {
  data: BranchData[];
  meta: ResponseMeta;
}
export interface AllReports {
  data: AllReportData[];
  meta: ResponseMeta;
}

export type ResponseTypes =
  | UserData[]
  | PortalData[]
  | MerchantData[]
  | PageData[]
  | PageCreateData[]
  | AdsData[]
  | OrdersData[]
  | StoreCategoriesData[]
  | BillerCategoriesData[]
  | WithdrawsData[]
  | ProductsData[]
  | ViewersData[]
  | ACHData[]
  | DMCAData[]
  | AffiliateCodesData[]
  | CardData[]
  | BannersData[]
  | NotificationData[]
  | StreamData[]
  | ReferralData[]
  | LogsData[]
  | RemoteEventData[]
  | AgreementData[]
  | BillersData[]
  | KeyVaultData[]
  | BranchData[]
  | AllReportData[]
  | StreamAchievementData[]
  | AffiliateCodeOrderData[];
