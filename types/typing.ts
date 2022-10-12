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
};

export type LoginProps = {
  email: string;
  password: string;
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
  contact_number?: number;
  type_of_account?: any;
  roles: any;
  reported_portals: string[];
  reported_products: string[];
  stores: [];
}
