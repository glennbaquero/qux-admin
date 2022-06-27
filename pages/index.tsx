import { FormControl, Grid, Input, Text } from '@chakra-ui/react';
import { FC } from 'react';

const Home: FC = () => (
  <Grid placeContent="center" h="100vh">
    <Text>Sign in</Text>
    <FormControl isRequired>
      <Input id="first-name" placeholder="First name" />
    </FormControl>
    <FormControl isRequired>
      <Input id="first-name" placeholder="First name" />
    </FormControl>
  </Grid>
);

export default Home;
