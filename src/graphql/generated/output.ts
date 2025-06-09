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

export type CreateGuestsAnswerInput = {
  alcohol: Scalars['String']['input'];
  attending: Scalars['Boolean']['input'];
  message?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  specialRequirements?: InputMaybe<Scalars['String']['input']>;
};

export type GuestsAnswerModel = {
  __typename?: 'GuestsAnswerModel';
  alcohol: Scalars['String']['output'];
  attending: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  message?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  specialRequirements?: Maybe<Scalars['String']['output']>;
};

export type LocationModel = {
  __typename?: 'LocationModel';
  address: Scalars['String']['output'];
  mapLink: Scalars['String']['output'];
  name: Scalars['String']['output'];
  photo: Scalars['String']['output'];
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createGuestAnswers: GuestsAnswerModel;
  login: AuthModel;
  register: AuthModel;
  updateGuestAnswers: GuestsAnswerModel;
  updateHeaderInfo: WeddingHeaderModel;
  updateLocationInfo: LocationModel;
  updatePalette: WeddingPaletteModel;
  updatePostscriptum: WeddingPostscriptumModel;
  updateProgram: Array<ProgramItemModel>;
  updateSlug: WeddingSlugModel;
};


export type MutationCreateGuestAnswersArgs = {
  input: CreateGuestsAnswerInput;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLoginArgs = {
  data: LoginInput;
};


export type MutationRegisterArgs = {
  data: RegisterInput;
};


export type MutationUpdateGuestAnswersArgs = {
  input: UpdateGuestsAnswerInput;
};


export type MutationUpdateHeaderInfoArgs = {
  input: UpdateHeaderInfoInput;
};


export type MutationUpdateLocationInfoArgs = {
  input: UpdateLocationInfoInput;
};


export type MutationUpdatePaletteArgs = {
  input: UpdatePaletteInput;
};


export type MutationUpdatePostscriptumArgs = {
  input: UpdatePostscriptumInput;
};


export type MutationUpdateProgramArgs = {
  input: UpdateProgramInput;
};


export type MutationUpdateSlugArgs = {
  input: UpdateSlugInput;
};

export type ProgramItemModel = {
  __typename?: 'ProgramItemModel';
  description: Scalars['String']['output'];
  time: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  getGuestsAnswers: Array<GuestsAnswerModel>;
  getHeaderInfo: WeddingHeaderModel;
  getLocationInfo: LocationModel;
  getPalette: WeddingPaletteModel;
  getPostscriptum: WeddingPostscriptumModel;
  getProgram: Array<ProgramItemModel>;
  getSlug: WeddingSlugModel;
  logout: AuthModel;
  refresh: AuthModel;
};


export type QueryGetHeaderInfoArgs = {
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetLocationInfoArgs = {
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetPaletteArgs = {
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetPostscriptumArgs = {
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetProgramArgs = {
  publicSlug?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetSlugArgs = {
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type RegisterInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type UpdateGuestsAnswerInput = {
  alcohol: Scalars['String']['input'];
  attending: Scalars['Boolean']['input'];
  id: Scalars['String']['input'];
  message?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  specialRequirements?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateHeaderInfoInput = {
  coupleNames: Scalars['String']['input'];
  date: Scalars['String']['input'];
  headerDescription: Scalars['String']['input'];
  headerTitle: Scalars['String']['input'];
};

export type UpdateLocationInfoInput = {
  address: Scalars['String']['input'];
  mapLink: Scalars['String']['input'];
  name: Scalars['String']['input'];
  photo: Scalars['String']['input'];
};

export type UpdatePaletteInput = {
  palette: Array<Scalars['String']['input']>;
};

export type UpdatePostscriptumInput = {
  postscriptum: Scalars['String']['input'];
};

export type UpdateProgramInput = {
  program: Array<UpdateProgramItemInput>;
};

export type UpdateProgramItemInput = {
  description: Scalars['String']['input'];
  id?: InputMaybe<Scalars['String']['input']>;
  time: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type UpdateSlugInput = {
  publicSlug: Scalars['String']['input'];
};

export type WeddingHeaderModel = {
  __typename?: 'WeddingHeaderModel';
  coupleNames: Scalars['String']['output'];
  date: Scalars['String']['output'];
  headerDescription: Scalars['String']['output'];
  headerTitle: Scalars['String']['output'];
  photoUrl: Scalars['String']['output'];
};

export type WeddingPaletteModel = {
  __typename?: 'WeddingPaletteModel';
  palette: Array<Scalars['String']['output']>;
};

export type WeddingPostscriptumModel = {
  __typename?: 'WeddingPostscriptumModel';
  postscriptum: Scalars['String']['output'];
};

export type WeddingSlugModel = {
  __typename?: 'WeddingSlugModel';
  publicSlug: Scalars['String']['output'];
};

export type CreateUserMutationVariables = Exact<{
  data: RegisterInput;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', register: { __typename?: 'AuthModel', accessToken: string, userId: string } };

export type LoginUserMutationVariables = Exact<{
  data: LoginInput;
}>;


export type LoginUserMutation = { __typename?: 'Mutation', login: { __typename?: 'AuthModel', accessToken: string, userId: string } };

export type CreateGuestAnswersMutationVariables = Exact<{
  input: CreateGuestsAnswerInput;
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type CreateGuestAnswersMutation = { __typename?: 'Mutation', createGuestAnswers: { __typename?: 'GuestsAnswerModel', name: string, phone: string, attending: boolean, alcohol: string, message?: string | null, specialRequirements?: string | null } };

export type UpdateGuestAnswersMutationVariables = Exact<{
  input: UpdateGuestsAnswerInput;
}>;


export type UpdateGuestAnswersMutation = { __typename?: 'Mutation', updateGuestAnswers: { __typename?: 'GuestsAnswerModel', id: string, name: string, phone: string, attending: boolean, alcohol: string, message?: string | null, specialRequirements?: string | null } };

export type UpdateProgramMutationVariables = Exact<{
  input: UpdateProgramInput;
}>;


export type UpdateProgramMutation = { __typename?: 'Mutation', updateProgram: Array<{ __typename?: 'ProgramItemModel', time: string, title: string, description: string }> };

export type UpdateHeaderInfoMutationVariables = Exact<{
  input: UpdateHeaderInfoInput;
}>;


export type UpdateHeaderInfoMutation = { __typename?: 'Mutation', updateHeaderInfo: { __typename?: 'WeddingHeaderModel', coupleNames: string, date: string, headerTitle: string, headerDescription: string } };

export type UpdateLocationInfoMutationVariables = Exact<{
  input: UpdateLocationInfoInput;
}>;


export type UpdateLocationInfoMutation = { __typename?: 'Mutation', updateLocationInfo: { __typename?: 'LocationModel', name: string, address: string, mapLink: string, photo: string } };

export type UpdatePaletteMutationVariables = Exact<{
  input: UpdatePaletteInput;
}>;


export type UpdatePaletteMutation = { __typename?: 'Mutation', updatePalette: { __typename?: 'WeddingPaletteModel', palette: Array<string> } };

export type UpdatePostscriptumMutationVariables = Exact<{
  input: UpdatePostscriptumInput;
}>;


export type UpdatePostscriptumMutation = { __typename?: 'Mutation', updatePostscriptum: { __typename?: 'WeddingPostscriptumModel', postscriptum: string } };

export type UpdateSlugMutationVariables = Exact<{
  input: UpdateSlugInput;
}>;


export type UpdateSlugMutation = { __typename?: 'Mutation', updateSlug: { __typename?: 'WeddingSlugModel', publicSlug: string } };

export type GetGuestAnswersQueryVariables = Exact<{ [key: string]: never; }>;


export type GetGuestAnswersQuery = { __typename?: 'Query', getGuestsAnswers: Array<{ __typename?: 'GuestsAnswerModel', id: string, name: string, phone: string, attending: boolean, alcohol: string, message?: string | null, specialRequirements?: string | null }> };

export type GetHeaderInfoQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetHeaderInfoQuery = { __typename?: 'Query', getHeaderInfo: { __typename?: 'WeddingHeaderModel', coupleNames: string, date: string, headerTitle: string, headerDescription: string, photoUrl: string } };

export type GetLocationInfoQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetLocationInfoQuery = { __typename?: 'Query', getLocationInfo: { __typename?: 'LocationModel', name: string, address: string, mapLink: string, photo: string } };

export type GetPaletteQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetPaletteQuery = { __typename?: 'Query', getPalette: { __typename?: 'WeddingPaletteModel', palette: Array<string> } };

export type GetPostscriptumQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetPostscriptumQuery = { __typename?: 'Query', getPostscriptum: { __typename?: 'WeddingPostscriptumModel', postscriptum: string } };

export type GetProgramQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
  publicSlug?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetProgramQuery = { __typename?: 'Query', getProgram: Array<{ __typename?: 'ProgramItemModel', time: string, title: string, description: string }> };

export type GetSlugQueryVariables = Exact<{
  userId?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetSlugQuery = { __typename?: 'Query', getSlug: { __typename?: 'WeddingSlugModel', publicSlug: string } };

export type RefreshQueryVariables = Exact<{ [key: string]: never; }>;


export type RefreshQuery = { __typename?: 'Query', refresh: { __typename?: 'AuthModel', accessToken: string } };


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
export const CreateGuestAnswersDocument = gql`
    mutation createGuestAnswers($input: CreateGuestsAnswerInput!, $userId: String, $publicSlug: String) {
  createGuestAnswers(input: $input, userId: $userId, publicSlug: $publicSlug) {
    name
    phone
    attending
    alcohol
    message
    specialRequirements
  }
}
    `;
export type CreateGuestAnswersMutationFn = Apollo.MutationFunction<CreateGuestAnswersMutation, CreateGuestAnswersMutationVariables>;

/**
 * __useCreateGuestAnswersMutation__
 *
 * To run a mutation, you first call `useCreateGuestAnswersMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateGuestAnswersMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createGuestAnswersMutation, { data, loading, error }] = useCreateGuestAnswersMutation({
 *   variables: {
 *      input: // value for 'input'
 *      userId: // value for 'userId'
 *      publicSlug: // value for 'publicSlug'
 *   },
 * });
 */
export function useCreateGuestAnswersMutation(baseOptions?: Apollo.MutationHookOptions<CreateGuestAnswersMutation, CreateGuestAnswersMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateGuestAnswersMutation, CreateGuestAnswersMutationVariables>(CreateGuestAnswersDocument, options);
      }
export type CreateGuestAnswersMutationHookResult = ReturnType<typeof useCreateGuestAnswersMutation>;
export type CreateGuestAnswersMutationResult = Apollo.MutationResult<CreateGuestAnswersMutation>;
export type CreateGuestAnswersMutationOptions = Apollo.BaseMutationOptions<CreateGuestAnswersMutation, CreateGuestAnswersMutationVariables>;
export const UpdateGuestAnswersDocument = gql`
    mutation updateGuestAnswers($input: UpdateGuestsAnswerInput!) {
  updateGuestAnswers(input: $input) {
    id
    name
    phone
    attending
    alcohol
    message
    specialRequirements
  }
}
    `;
export type UpdateGuestAnswersMutationFn = Apollo.MutationFunction<UpdateGuestAnswersMutation, UpdateGuestAnswersMutationVariables>;

/**
 * __useUpdateGuestAnswersMutation__
 *
 * To run a mutation, you first call `useUpdateGuestAnswersMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateGuestAnswersMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateGuestAnswersMutation, { data, loading, error }] = useUpdateGuestAnswersMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateGuestAnswersMutation(baseOptions?: Apollo.MutationHookOptions<UpdateGuestAnswersMutation, UpdateGuestAnswersMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateGuestAnswersMutation, UpdateGuestAnswersMutationVariables>(UpdateGuestAnswersDocument, options);
      }
export type UpdateGuestAnswersMutationHookResult = ReturnType<typeof useUpdateGuestAnswersMutation>;
export type UpdateGuestAnswersMutationResult = Apollo.MutationResult<UpdateGuestAnswersMutation>;
export type UpdateGuestAnswersMutationOptions = Apollo.BaseMutationOptions<UpdateGuestAnswersMutation, UpdateGuestAnswersMutationVariables>;
export const UpdateProgramDocument = gql`
    mutation UpdateProgram($input: UpdateProgramInput!) {
  updateProgram(input: $input) {
    time
    title
    description
  }
}
    `;
export type UpdateProgramMutationFn = Apollo.MutationFunction<UpdateProgramMutation, UpdateProgramMutationVariables>;

/**
 * __useUpdateProgramMutation__
 *
 * To run a mutation, you first call `useUpdateProgramMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProgramMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProgramMutation, { data, loading, error }] = useUpdateProgramMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateProgramMutation(baseOptions?: Apollo.MutationHookOptions<UpdateProgramMutation, UpdateProgramMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateProgramMutation, UpdateProgramMutationVariables>(UpdateProgramDocument, options);
      }
export type UpdateProgramMutationHookResult = ReturnType<typeof useUpdateProgramMutation>;
export type UpdateProgramMutationResult = Apollo.MutationResult<UpdateProgramMutation>;
export type UpdateProgramMutationOptions = Apollo.BaseMutationOptions<UpdateProgramMutation, UpdateProgramMutationVariables>;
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
export const UpdateLocationInfoDocument = gql`
    mutation UpdateLocationInfo($input: UpdateLocationInfoInput!) {
  updateLocationInfo(input: $input) {
    name
    address
    mapLink
    photo
  }
}
    `;
export type UpdateLocationInfoMutationFn = Apollo.MutationFunction<UpdateLocationInfoMutation, UpdateLocationInfoMutationVariables>;

/**
 * __useUpdateLocationInfoMutation__
 *
 * To run a mutation, you first call `useUpdateLocationInfoMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateLocationInfoMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateLocationInfoMutation, { data, loading, error }] = useUpdateLocationInfoMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateLocationInfoMutation(baseOptions?: Apollo.MutationHookOptions<UpdateLocationInfoMutation, UpdateLocationInfoMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateLocationInfoMutation, UpdateLocationInfoMutationVariables>(UpdateLocationInfoDocument, options);
      }
export type UpdateLocationInfoMutationHookResult = ReturnType<typeof useUpdateLocationInfoMutation>;
export type UpdateLocationInfoMutationResult = Apollo.MutationResult<UpdateLocationInfoMutation>;
export type UpdateLocationInfoMutationOptions = Apollo.BaseMutationOptions<UpdateLocationInfoMutation, UpdateLocationInfoMutationVariables>;
export const UpdatePaletteDocument = gql`
    mutation UpdatePalette($input: UpdatePaletteInput!) {
  updatePalette(input: $input) {
    palette
  }
}
    `;
export type UpdatePaletteMutationFn = Apollo.MutationFunction<UpdatePaletteMutation, UpdatePaletteMutationVariables>;

/**
 * __useUpdatePaletteMutation__
 *
 * To run a mutation, you first call `useUpdatePaletteMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePaletteMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePaletteMutation, { data, loading, error }] = useUpdatePaletteMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatePaletteMutation(baseOptions?: Apollo.MutationHookOptions<UpdatePaletteMutation, UpdatePaletteMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatePaletteMutation, UpdatePaletteMutationVariables>(UpdatePaletteDocument, options);
      }
export type UpdatePaletteMutationHookResult = ReturnType<typeof useUpdatePaletteMutation>;
export type UpdatePaletteMutationResult = Apollo.MutationResult<UpdatePaletteMutation>;
export type UpdatePaletteMutationOptions = Apollo.BaseMutationOptions<UpdatePaletteMutation, UpdatePaletteMutationVariables>;
export const UpdatePostscriptumDocument = gql`
    mutation UpdatePostscriptum($input: UpdatePostscriptumInput!) {
  updatePostscriptum(input: $input) {
    postscriptum
  }
}
    `;
export type UpdatePostscriptumMutationFn = Apollo.MutationFunction<UpdatePostscriptumMutation, UpdatePostscriptumMutationVariables>;

/**
 * __useUpdatePostscriptumMutation__
 *
 * To run a mutation, you first call `useUpdatePostscriptumMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdatePostscriptumMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updatePostscriptumMutation, { data, loading, error }] = useUpdatePostscriptumMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdatePostscriptumMutation(baseOptions?: Apollo.MutationHookOptions<UpdatePostscriptumMutation, UpdatePostscriptumMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdatePostscriptumMutation, UpdatePostscriptumMutationVariables>(UpdatePostscriptumDocument, options);
      }
export type UpdatePostscriptumMutationHookResult = ReturnType<typeof useUpdatePostscriptumMutation>;
export type UpdatePostscriptumMutationResult = Apollo.MutationResult<UpdatePostscriptumMutation>;
export type UpdatePostscriptumMutationOptions = Apollo.BaseMutationOptions<UpdatePostscriptumMutation, UpdatePostscriptumMutationVariables>;
export const UpdateSlugDocument = gql`
    mutation UpdateSlug($input: UpdateSlugInput!) {
  updateSlug(input: $input) {
    publicSlug
  }
}
    `;
export type UpdateSlugMutationFn = Apollo.MutationFunction<UpdateSlugMutation, UpdateSlugMutationVariables>;

/**
 * __useUpdateSlugMutation__
 *
 * To run a mutation, you first call `useUpdateSlugMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateSlugMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateSlugMutation, { data, loading, error }] = useUpdateSlugMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateSlugMutation(baseOptions?: Apollo.MutationHookOptions<UpdateSlugMutation, UpdateSlugMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateSlugMutation, UpdateSlugMutationVariables>(UpdateSlugDocument, options);
      }
export type UpdateSlugMutationHookResult = ReturnType<typeof useUpdateSlugMutation>;
export type UpdateSlugMutationResult = Apollo.MutationResult<UpdateSlugMutation>;
export type UpdateSlugMutationOptions = Apollo.BaseMutationOptions<UpdateSlugMutation, UpdateSlugMutationVariables>;
export const GetGuestAnswersDocument = gql`
    query GetGuestAnswers {
  getGuestsAnswers {
    id
    name
    phone
    attending
    alcohol
    message
    specialRequirements
  }
}
    `;

/**
 * __useGetGuestAnswersQuery__
 *
 * To run a query within a React component, call `useGetGuestAnswersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetGuestAnswersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetGuestAnswersQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetGuestAnswersQuery(baseOptions?: Apollo.QueryHookOptions<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>(GetGuestAnswersDocument, options);
      }
export function useGetGuestAnswersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>(GetGuestAnswersDocument, options);
        }
export function useGetGuestAnswersSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>(GetGuestAnswersDocument, options);
        }
export type GetGuestAnswersQueryHookResult = ReturnType<typeof useGetGuestAnswersQuery>;
export type GetGuestAnswersLazyQueryHookResult = ReturnType<typeof useGetGuestAnswersLazyQuery>;
export type GetGuestAnswersSuspenseQueryHookResult = ReturnType<typeof useGetGuestAnswersSuspenseQuery>;
export type GetGuestAnswersQueryResult = Apollo.QueryResult<GetGuestAnswersQuery, GetGuestAnswersQueryVariables>;
export const GetHeaderInfoDocument = gql`
    query GetHeaderInfo($userId: String, $publicSlug: String) {
  getHeaderInfo(userId: $userId, publicSlug: $publicSlug) {
    coupleNames
    date
    headerTitle
    headerDescription
    photoUrl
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
export const GetLocationInfoDocument = gql`
    query GetLocationInfo($userId: String, $publicSlug: String) {
  getLocationInfo(userId: $userId, publicSlug: $publicSlug) {
    name
    address
    mapLink
    photo
  }
}
    `;

/**
 * __useGetLocationInfoQuery__
 *
 * To run a query within a React component, call `useGetLocationInfoQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetLocationInfoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetLocationInfoQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *      publicSlug: // value for 'publicSlug'
 *   },
 * });
 */
export function useGetLocationInfoQuery(baseOptions?: Apollo.QueryHookOptions<GetLocationInfoQuery, GetLocationInfoQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetLocationInfoQuery, GetLocationInfoQueryVariables>(GetLocationInfoDocument, options);
      }
export function useGetLocationInfoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetLocationInfoQuery, GetLocationInfoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetLocationInfoQuery, GetLocationInfoQueryVariables>(GetLocationInfoDocument, options);
        }
export function useGetLocationInfoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetLocationInfoQuery, GetLocationInfoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetLocationInfoQuery, GetLocationInfoQueryVariables>(GetLocationInfoDocument, options);
        }
export type GetLocationInfoQueryHookResult = ReturnType<typeof useGetLocationInfoQuery>;
export type GetLocationInfoLazyQueryHookResult = ReturnType<typeof useGetLocationInfoLazyQuery>;
export type GetLocationInfoSuspenseQueryHookResult = ReturnType<typeof useGetLocationInfoSuspenseQuery>;
export type GetLocationInfoQueryResult = Apollo.QueryResult<GetLocationInfoQuery, GetLocationInfoQueryVariables>;
export const GetPaletteDocument = gql`
    query GetPalette($userId: String, $publicSlug: String) {
  getPalette(userId: $userId, publicSlug: $publicSlug) {
    palette
  }
}
    `;

/**
 * __useGetPaletteQuery__
 *
 * To run a query within a React component, call `useGetPaletteQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPaletteQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPaletteQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *      publicSlug: // value for 'publicSlug'
 *   },
 * });
 */
export function useGetPaletteQuery(baseOptions?: Apollo.QueryHookOptions<GetPaletteQuery, GetPaletteQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetPaletteQuery, GetPaletteQueryVariables>(GetPaletteDocument, options);
      }
export function useGetPaletteLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetPaletteQuery, GetPaletteQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetPaletteQuery, GetPaletteQueryVariables>(GetPaletteDocument, options);
        }
export function useGetPaletteSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetPaletteQuery, GetPaletteQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetPaletteQuery, GetPaletteQueryVariables>(GetPaletteDocument, options);
        }
export type GetPaletteQueryHookResult = ReturnType<typeof useGetPaletteQuery>;
export type GetPaletteLazyQueryHookResult = ReturnType<typeof useGetPaletteLazyQuery>;
export type GetPaletteSuspenseQueryHookResult = ReturnType<typeof useGetPaletteSuspenseQuery>;
export type GetPaletteQueryResult = Apollo.QueryResult<GetPaletteQuery, GetPaletteQueryVariables>;
export const GetPostscriptumDocument = gql`
    query GetPostscriptum($userId: String, $publicSlug: String) {
  getPostscriptum(userId: $userId, publicSlug: $publicSlug) {
    postscriptum
  }
}
    `;

/**
 * __useGetPostscriptumQuery__
 *
 * To run a query within a React component, call `useGetPostscriptumQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPostscriptumQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPostscriptumQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *      publicSlug: // value for 'publicSlug'
 *   },
 * });
 */
export function useGetPostscriptumQuery(baseOptions?: Apollo.QueryHookOptions<GetPostscriptumQuery, GetPostscriptumQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetPostscriptumQuery, GetPostscriptumQueryVariables>(GetPostscriptumDocument, options);
      }
export function useGetPostscriptumLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetPostscriptumQuery, GetPostscriptumQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetPostscriptumQuery, GetPostscriptumQueryVariables>(GetPostscriptumDocument, options);
        }
export function useGetPostscriptumSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetPostscriptumQuery, GetPostscriptumQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetPostscriptumQuery, GetPostscriptumQueryVariables>(GetPostscriptumDocument, options);
        }
export type GetPostscriptumQueryHookResult = ReturnType<typeof useGetPostscriptumQuery>;
export type GetPostscriptumLazyQueryHookResult = ReturnType<typeof useGetPostscriptumLazyQuery>;
export type GetPostscriptumSuspenseQueryHookResult = ReturnType<typeof useGetPostscriptumSuspenseQuery>;
export type GetPostscriptumQueryResult = Apollo.QueryResult<GetPostscriptumQuery, GetPostscriptumQueryVariables>;
export const GetProgramDocument = gql`
    query GetProgram($userId: String, $publicSlug: String) {
  getProgram(userId: $userId, publicSlug: $publicSlug) {
    time
    title
    description
  }
}
    `;

/**
 * __useGetProgramQuery__
 *
 * To run a query within a React component, call `useGetProgramQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProgramQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProgramQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *      publicSlug: // value for 'publicSlug'
 *   },
 * });
 */
export function useGetProgramQuery(baseOptions?: Apollo.QueryHookOptions<GetProgramQuery, GetProgramQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProgramQuery, GetProgramQueryVariables>(GetProgramDocument, options);
      }
export function useGetProgramLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProgramQuery, GetProgramQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProgramQuery, GetProgramQueryVariables>(GetProgramDocument, options);
        }
export function useGetProgramSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProgramQuery, GetProgramQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetProgramQuery, GetProgramQueryVariables>(GetProgramDocument, options);
        }
export type GetProgramQueryHookResult = ReturnType<typeof useGetProgramQuery>;
export type GetProgramLazyQueryHookResult = ReturnType<typeof useGetProgramLazyQuery>;
export type GetProgramSuspenseQueryHookResult = ReturnType<typeof useGetProgramSuspenseQuery>;
export type GetProgramQueryResult = Apollo.QueryResult<GetProgramQuery, GetProgramQueryVariables>;
export const GetSlugDocument = gql`
    query GetSlug($userId: String) {
  getSlug(userId: $userId) {
    publicSlug
  }
}
    `;

/**
 * __useGetSlugQuery__
 *
 * To run a query within a React component, call `useGetSlugQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetSlugQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetSlugQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useGetSlugQuery(baseOptions?: Apollo.QueryHookOptions<GetSlugQuery, GetSlugQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetSlugQuery, GetSlugQueryVariables>(GetSlugDocument, options);
      }
export function useGetSlugLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetSlugQuery, GetSlugQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetSlugQuery, GetSlugQueryVariables>(GetSlugDocument, options);
        }
export function useGetSlugSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetSlugQuery, GetSlugQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetSlugQuery, GetSlugQueryVariables>(GetSlugDocument, options);
        }
export type GetSlugQueryHookResult = ReturnType<typeof useGetSlugQuery>;
export type GetSlugLazyQueryHookResult = ReturnType<typeof useGetSlugLazyQuery>;
export type GetSlugSuspenseQueryHookResult = ReturnType<typeof useGetSlugSuspenseQuery>;
export type GetSlugQueryResult = Apollo.QueryResult<GetSlugQuery, GetSlugQueryVariables>;
export const RefreshDocument = gql`
    query Refresh {
  refresh {
    accessToken
  }
}
    `;

/**
 * __useRefreshQuery__
 *
 * To run a query within a React component, call `useRefreshQuery` and pass it any options that fit your needs.
 * When your component renders, `useRefreshQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRefreshQuery({
 *   variables: {
 *   },
 * });
 */
export function useRefreshQuery(baseOptions?: Apollo.QueryHookOptions<RefreshQuery, RefreshQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<RefreshQuery, RefreshQueryVariables>(RefreshDocument, options);
      }
export function useRefreshLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<RefreshQuery, RefreshQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<RefreshQuery, RefreshQueryVariables>(RefreshDocument, options);
        }
export function useRefreshSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<RefreshQuery, RefreshQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<RefreshQuery, RefreshQueryVariables>(RefreshDocument, options);
        }
export type RefreshQueryHookResult = ReturnType<typeof useRefreshQuery>;
export type RefreshLazyQueryHookResult = ReturnType<typeof useRefreshLazyQuery>;
export type RefreshSuspenseQueryHookResult = ReturnType<typeof useRefreshSuspenseQuery>;
export type RefreshQueryResult = Apollo.QueryResult<RefreshQuery, RefreshQueryVariables>;