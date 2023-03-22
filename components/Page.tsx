import useNavigation, { Pages } from '@store/useNavigation';
import Admin from 'pages/admin';
import { FC, useEffect } from 'react';

type Props = {
  nav: Pages;
};

const Page: FC<Props> = ({ nav }) => {
  const setPage = useNavigation((e) => e.setPage);
  useEffect(() => {
    setPage(nav);
  }, [nav, setPage]);
  return (
    <>
      <Admin />
    </>
  );
};

export default Page;
