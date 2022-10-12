import { Button, Flex, Stack, Text } from '@chakra-ui/react';
import PageContainer from '@components/PageContainer';
import useNavigation from '@store/useNavigation';
import useUser from '@store/useUser';
import axios from 'axios';
import { STAGING_URL } from 'constants/url';
import { useRouter } from 'next/router';
import qs from 'query-string';
import { FC } from 'react';
import { FieldValues, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { CreatePageProps } from 'types/typing';
import { toast } from 'utils/toast';
import AddPageInfo from './AddPageInfo';

const AddNewPage: FC = () => {
    const setCurrentNav = useNavigation((state) => state.setPage);
    const methods = useForm();
    const { handleSubmit } = methods;
    const user = useUser((e) => e.user);
    const setNav = useNavigation((e) => e.setPage);

    const { isLoading, mutate } = useMutation(
        async ({
            type,
            name,
            content_ids,
        }: CreatePageProps) => {
            const params = qs.stringify({
                type,
                name,
                content_ids,
            });

            return axios.post(`${STAGING_URL}/admin/page/create`, params, {
                headers: {
                    Authorization: `Bearer ${user?.token}`,
                },
            });
        },
        {
            onSuccess: ({ data }) => {
                if (data.status.success) {
                    setNav('all-users');
                    toast(`${data?.status.message}`);
                }
            },
            onError: (ex: XMLHttpRequest) => {
                console.error(ex); // eslint-disable-line
                toast(`${ex.response.data.error}`, { status: 'error' });
            },
        }
    );

    const onSubmit: SubmitHandler<FieldValues> = async ({
        type,
        name,
        content_ids,
    }): Promise<void> => {
        mutate({ type, name, content_ids });
    };

    const payloads = {
        type: '',
        name: '',
        content_ids: []
    }

    const router = useRouter()

    const handleAddPage = (event) => {
        event.preventDefault();

        axios.post(`${STAGING_URL}/admin/page/create`, payloads, {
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
                Add New Page
            </Text>
            <FormProvider {...methods}>
                {/* <form onSubmit={handleSubmit(onSubmit)}> */}
                <Flex>
                    <Stack bg="gray.600" w="540px" h="auto" mr="24px" borderRadius="10px" spacing="2rem">
                        <AddPageInfo payloads={payloads} />
                        <Stack direction="row" spacing="23px" justifyContent="flex-end" px="30px" pb="2rem">
                            <Button borderRadius="5px" variant="transparent" onClick={(): void => setCurrentNav('page-table-list')}>
                                Cancel
                            </Button>
                            <Button borderRadius="5px" variant="success" type="submit" isLoading={isLoading} onClick={handleAddPage}>
                                Add New Page
                            </Button>
                        </Stack>
                    </Stack>
                </Flex>
                {/* </form> */}
            </FormProvider>
        </PageContainer>
    );
};

export default AddNewPage;
