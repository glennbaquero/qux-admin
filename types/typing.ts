/* eslint-disable @typescript-eslint/no-explicit-any */
export type CreateUserProps = {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  password_confirmation: string;
  contact_number: string;
  username: string;
  role: string;
  status: string;
  roles: string[];
};

export type LoginProps = {
  email: string;
  password: string;
};

export type ResetPasswordProps = {
  email: string;
  password: string;
  password_confirmation: string;
  token: string;
};

export type CreatePageProps = {
  name: string;
  type: string;
  content_ids: any;
};

export interface UserInfoProps {
  id?: number;
  firstname?: string;
  lastname?: string;
  email?: string;
  status?: string;
  qux_token?: string;
  contact_number?: string;
  special_token?: string;
  organization_agreement?: boolean;
  type_of_account?: any;
  roles: any;
  reported_portals: string[];
  reported_products: string[];
  stores?: [
    {
      id: number;
      name: string;
      company_name: string;
      store_category_id: number;
      user_id: number;
      description: null;
      phone_number: string;
      banned_at: null;
      status: string;
      products: [];
    }
  ];
  portals?: [
    {
      id: 275;
      name: string;
      access_right_id: number;
      rating_id: number;
      name_color: any;
      category_id: number;
      sub_category_id: any;
      user_id: number;
      description: any;
      description_color: any;
      trailer_type: any;
      portal_availability_id: any;
      subscription_pricing: any;
      status: string;
      deleted_at: any;
      banned_at: any;
      authorization_key: string;
      stream: number;
      popout_chat: number;
      is_easy_portal: boolean;
      id_name: string;
      vod_available: boolean;
    }
  ];

  formatted_portals?: [
    {
      id: number;
      label: string;
      value: number;
      name: number;
    }
  ];

  profiles?: [
    {
      id: number;
      name: string;
      username: string;
    }
  ];
  content_creator_aggreement: boolean;
  merchant_aggreement: boolean;
  advertiser_aggreement: boolean;
  purchaser_aggreement: boolean;
  box_id: string;
  box_status: string;
  link_products: [];
  affiliates_discount: any;
  affiliates_code: string;
  livestream_key: string;
  active_livestream: string;
  el_number: string;
  corporation_name: string;
  business_license: string;
  contact_person_firstname: string;
  contact_person_lastname: string;
  contact_person_email: string;
  contact_person_phone: string;
  subscription_details?: {
    product_id: number;
    list: string;
    cancellation_date: string;
    is_cancelled: boolean;
  };
}

export interface UnusedTokenProps {
  month?: string;
  day?: string;
  year?: string;
  unusedTokens: number;
}

export interface TokenBalancePerUserProps {
  tokenBalancePerUser: number;
  month?: string;
  day?: string;
  year?: string;
}

export interface OverallAmountsOfPurchasesMadeWithTokensProps {
  overallAmountsOfPurchasesMadeWithTokens: number;
  month?: string;
  day?: string;
  year?: string;
}

export interface OverallAmountsOfTokenPurchasedProps {
  overallAmountsOfPurchasesMadeWithTokens: number;
  month?: string;
  day?: string;
  year?: string;
}

export type ChartResponseType =
  | UnusedTokenProps[]
  | TokenBalancePerUserProps[]
  | OverallAmountsOfPurchasesMadeWithTokensProps[]
  | OverallAmountsOfTokenPurchasedProps[];

export type PortalInfoProps = {
  id?: number;
  name?: string;
  access_right_id?: number;
  rating_id?: number;
  name_color?: string;
  category_id?: number;
  sub_category_id?: number;
  user_id?: number;
  description?: string;
  description_color?: string;
  trailer_type?: 'file' | 'url';
  portal_availability_id?: number;
  subscription_pricing?: number;
  status?: string;
  authorization_key?: string;
  stream?: number;
  popout_chat?: number;
  category?: {
    id: number;
    name: string;
    node_id: number;
  };
  sub_category?: {
    id: number;
    category_id: number;
    name: string;
  };
  rating_name?: string;
  is_easy_portal: boolean;
  id_name: string;
  vod_available: boolean;
};

export interface DMCAInfoProps {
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
  portal?: {
    id: number;
    name: string;
  };
  retraction?: {
    id: number;
    name: string;
    date: string;
    retraction_type: string;
    reason: string;
  };
  counter_notice?: {
    name: string;
    date: string;
    email: string;
    phone_number: string;
    address: string;
  };
  court_order?: {
    name: string;
    date: string;
    email: string;
    phone_number: string;
    address: string;
    file: string;
  };
  note?: string;
  portal_id?: number;
}

export type CreateSettingsProps = {
  settings?: {
    video_player: string;
    required_password_onpurchase: string;
    required_password_onprofile: string;
    show_store: string;
  };
  video_player?: string;
  required_password_onpurchase?: string;
  required_password_onprofile?: string;
  show_store?: string;
};
