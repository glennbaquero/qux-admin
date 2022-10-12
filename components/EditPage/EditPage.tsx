import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import useUser from '@store/useUser';
import axios from 'axios';
import { STAGING_URL } from 'constants/url';
import { useRouter } from 'next/router';
import { FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import EditPageInfo from './EditPageInfo';

const EditPage: FC = () => {
    const setCurrentNav = useNavigation((state) => state.setPage);
    const methods = useForm();
    const { handleSubmit } = methods;
    const user = useUser((e) => e.user);
    const setNav = useNavigation((e) => e.setPage);
    const localStorageData = localStorage.getItem('pageEditData') ?? '';
    const pageData = JSON.parse(localStorageData);

    const payloads = {
        type: pageData.type,
        name: pageData.name,
        content_ids: pageData.content_ids
    }

    const router = useRouter()

    const handleUpdatePage = (event) => {
        event.preventDefault();

        if (payloads.content_ids.some((o) => o.hasOwnProperty('id'))) {
            payloads.content_ids = payloads.content_ids.map(a => a.id);
        }

        axios.patch(`${STAGING_URL}/admin/page/${pageData.id}/update`, payloads, {
            headers: {
                Authorization: `Bearer ${user?.token}`,
            }
        })
            .then(response => {
                setNav('page-table-list');

            }).catch(error => {
                //
            })
    }

    return (
        <PageContainer>
            <Text fontSize="24px" lineHeight="1rem" fontWeight={500} mt="29px" mb="14px">
                Edit Page
            </Text>
            <FormProvider {...methods}>
                {/* <form onSubmit={handleSubmit(onSubmit)}> */}
                <Flex>
                    <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
                        <EditPageInfo payloads={payloads} />
                        <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                            <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('page-table-list')}>
                                Cancel
                            </Button>
                            <Button borderRadius="5px" variant="success" type="submit" onClick={handleUpdatePage}>
                                Update Page
                            </Button>
                        </Stack>
                    </Stack>
                </Flex>
                {/* </form> */}
            </FormProvider>
        </PageContainer>
    );
};

export default EditPage;
