export type CreateUserProps = {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  password_confirmation: string;
  contact_number: string;
  username: string;
};

export type LoginProps = {
  email: string;
  password: string;
};
