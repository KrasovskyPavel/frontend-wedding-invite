import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type AuthModel = {
  __typename?: 'AuthModel';
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
  userId: Scalars['String']['output'];
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  login: AuthModel;
  register: AuthModel;
  updateHeaderInfo: WeddingModel;
};


export type MutationLoginArgs = {
  data: LoginInput;
};


export type MutationRegisterArgs = {
  data: RegisterInput;
};


export type MutationUpdateHeaderInfoArgs = {
  input: UpdateHeaderInfoInput;
};

export type Query = {
  __typename?: 'Query';
  getHeaderInfo: WeddingModel;
  logout: AuthModel;
  refresh: AuthModel;
};


export type QueryGetHeaderInfoArgs = {
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type RegisterInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type UpdateHeaderInfoInput = {
  coupleNames: Scalars['String']['input'];
  date: Scalars['String']['input'];
  headerDescription: Scalars['String']['input'];
  headerTitle: Scalars['String']['input'];
};

export type WeddingModel = {
  __typename?: 'WeddingModel';
  coupleNames: Scalars['String']['output'];
  date: Scalars['String']['output'];
  headerDescription: Scalars['String']['output'];
  headerTitle: Scalars['String']['output'];
};

export type CreateUserMutationVariables = Exact<{
  data: RegisterInput;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', register: { __typename?: 'AuthModel', accessToken: string, userId: string } };

export type LoginUserMutationVariables = Exact<{
  data: LoginInput;
}>;


export type LoginUserMutation = { __typename?: 'Mutation', login: { __typename?: 'AuthModel', accessToken: string, userId: string } };

export type GetHeaderInfoQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetHeaderInfoQuery = { __typename?: 'Query', getHeaderInfo: { __typename?: 'WeddingModel', coupleNames: string, date: string, headerTitle: string, headerDescription: string } };

export type UpdateHeaderInfoMutationVariables = Exact<{
  input: UpdateHeaderInfoInput;
}>;


export type UpdateHeaderInfoMutation = { __typename?: 'Mutation', updateHeaderInfo: { __typename?: 'WeddingModel', coupleNames: string, date: string, headerTitle: string, headerDescription: string } };


export const CreateUserDocument = gql`
    mutation CreateUser($data: RegisterInput!) {
  register(data: $data) {
    accessToken
    userId
  }
}
    `;
export type CreateUserMutationFn = Apollo.MutationFunction<CreateUserMutation, CreateUserMutationVariables>;

/**
 * __useCreateUserMutation__
 *
 * To run a mutation, you first call `useCreateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createUserMutation, { data, loading, error }] = useCreateUserMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useCreateUserMutation(baseOptions?: Apollo.MutationHookOptions<CreateUserMutation, CreateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateUserMutation, CreateUserMutationVariables>(CreateUserDocument, options);
      }
export type CreateUserMutationHookResult = ReturnType<typeof useCreateUserMutation>;
export type CreateUserMutationResult = Apollo.MutationResult<CreateUserMutation>;
export type CreateUserMutationOptions = Apollo.BaseMutationOptions<CreateUserMutation, CreateUserMutationVariables>;
export const LoginUserDocument = gql`
    mutation LoginUser($data: LoginInput!) {
  login(data: $data) {
    accessToken
    userId
  }
}
    `;
export type LoginUserMutationFn = Apollo.MutationFunction<LoginUserMutation, LoginUserMutationVariables>;

/**
 * __useLoginUserMutation__
 *
 * To run a mutation, you first call `useLoginUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginUserMutation, { data, loading, error }] = useLoginUserMutation({
 *   variables: {
 *      data: // value for 'data'
 *   },
 * });
 */
export function useLoginUserMutation(baseOptions?: Apollo.MutationHookOptions<LoginUserMutation, LoginUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LoginUserMutation, LoginUserMutationVariables>(LoginUserDocument, options);
      }
export type LoginUserMutationHookResult = ReturnType<typeof useLoginUserMutation>;
export type LoginUserMutationResult = Apollo.MutationResult<LoginUserMutation>;
export type LoginUserMutationOptions = Apollo.BaseMutationOptions<LoginUserMutation, LoginUserMutationVariables>;
export const GetHeaderInfoDocument = gql`
    query GetHeaderInfo($userId: String, $publicSlug: String) {
  getHeaderInfo(userId: $userId, publicSlug: $publicSlug) {
    coupleNames
    date
    headerTitle
    headerDescription
  }
}
    `;

/**
 * __useGetHeaderInfoQuery__
 *
 * To run a query within a React component, call `useGetHeaderInfoQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetHeaderInfoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetHeaderInfoQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *      publicSlug: // value for 'publicSlug'
 *   },
 * });
 */
export function useGetHeaderInfoQuery(baseOptions?: Apollo.QueryHookOptions<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>(GetHeaderInfoDocument, options);
      }
export function useGetHeaderInfoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>(GetHeaderInfoDocument, options);
        }
export function useGetHeaderInfoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>(GetHeaderInfoDocument, options);
        }
export type GetHeaderInfoQueryHookResult = ReturnType<typeof useGetHeaderInfoQuery>;
export type GetHeaderInfoLazyQueryHookResult = ReturnType<typeof useGetHeaderInfoLazyQuery>;
export type GetHeaderInfoSuspenseQueryHookResult = ReturnType<typeof useGetHeaderInfoSuspenseQuery>;
export type GetHeaderInfoQueryResult = Apollo.QueryResult<GetHeaderInfoQuery, GetHeaderInfoQueryVariables>;
export const UpdateHeaderInfoDocument = gql`
    mutation UpdateHeaderInfo($input: UpdateHeaderInfoInput!) {
  updateHeaderInfo(input: $input) {
    coupleNames
    date
    headerTitle
    headerDescription
  }
}
    `;
export type UpdateHeaderInfoMutationFn = Apollo.MutationFunction<UpdateHeaderInfoMutation, UpdateHeaderInfoMutationVariables>;

/**
 * __useUpdateHeaderInfoMutation__
 *
 * To run a mutation, you first call `useUpdateHeaderInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateHeaderInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateHeaderInfoMutation, { data, loading, error }] = useUpdateHeaderInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateHeaderInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateHeaderInfoMutation, UpdateHeaderInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateHeaderInfoMutation, UpdateHeaderInfoMutationVariables>(UpdateHeaderInfoDocument, options);
      }
export type UpdateHeaderInfoMutationHookResult = ReturnType<typeof useUpdateHeaderInfoMutation>;
export type UpdateHeaderInfoMutationResult = Apollo.MutationResult<UpdateHeaderInfoMutation>;
export type UpdateHeaderInfoMutationOptions = Apollo.BaseMutationOptions<UpdateHeaderInfoMutation, UpdateHeaderInfoMutationVariables>;