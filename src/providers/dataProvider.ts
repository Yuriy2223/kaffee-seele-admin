import {
  DataProvider,
  RaRecord,
  fetchUtils,
  GetListParams,
  GetOneParams,
  GetManyParams,
  GetManyReferenceParams,
  UpdateParams,
  UpdateManyParams,
  CreateParams,
  DeleteParams,
  DeleteManyParams,
} from 'react-admin';
import { stringify } from 'query-string';

const apiUrl = '/api';
const httpClient = fetchUtils.fetchJson;

const toRaRecord = <RecordType extends RaRecord = RaRecord>(
  record: unknown
): RecordType => {
  const item = record as Record<string, unknown>;
  const id = item._id ?? item.id;
  return {
    ...item,
    id,
  } as unknown as RecordType;
};

export const dataProvider: DataProvider = {
  getList: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: GetListParams
  ) => {
    const { page, perPage } = params.pagination || { page: 1, perPage: 10 };
    const { field, order } = params.sort || {
      field: 'createdAt',
      order: 'DESC',
    };
    const query = {
      sort: JSON.stringify([field, order]),
      range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
      filter: JSON.stringify(params.filter),
    };
    const url = `${apiUrl}/${resource}?${stringify(query)}`;

    return httpClient(url).then(({ headers, json }) => ({
      data: ((json as unknown[]) || []).map(toRaRecord<RecordType>),
      total: parseInt(
        headers.get('content-range')?.split('/').pop() || '0',
        10
      ),
    }));
  },

  getOne: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: GetOneParams
  ) =>
    httpClient(`${apiUrl}/${resource}/${params.id}`).then(({ json }) => ({
      data: toRaRecord<RecordType>(json),
    })),

  getMany: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: GetManyParams
  ) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };
    const url = `${apiUrl}/${resource}?${stringify(query)}`;
    return httpClient(url).then(({ json }) => ({
      data: ((json as unknown[]) || []).map(toRaRecord<RecordType>),
    }));
  },

  getManyReference: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: GetManyReferenceParams
  ) => {
    const { page, perPage } = params.pagination || { page: 1, perPage: 10 };
    const { field, order } = params.sort || {
      field: 'createdAt',
      order: 'DESC',
    };
    const query = {
      sort: JSON.stringify([field, order]),
      range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
      filter: JSON.stringify({
        ...params.filter,
        [params.target]: params.id,
      }),
    };
    const url = `${apiUrl}/${resource}?${stringify(query)}`;

    return httpClient(url).then(({ headers, json }) => ({
      data: ((json as unknown[]) || []).map(toRaRecord<RecordType>),
      total: parseInt(
        headers.get('content-range')?.split('/').pop() || '0',
        10
      ),
    }));
  },

  update: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: UpdateParams
  ) =>
    httpClient(`${apiUrl}/${resource}/${params.id}`, {
      method: 'PUT',
      body: JSON.stringify(params.data),
    }).then(({ json }) => ({
      data: toRaRecord<RecordType>(json),
    })),

  updateMany: (resource: string, params: UpdateManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };
    return httpClient(`${apiUrl}/${resource}?${stringify(query)}`, {
      method: 'PUT',
      body: JSON.stringify(params.data),
    }).then(() => ({
      data: params.ids,
    }));
  },

  create: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: CreateParams
  ) =>
    httpClient(`${apiUrl}/${resource}`, {
      method: 'POST',
      body: JSON.stringify(params.data),
    }).then(({ json }) => ({
      data: toRaRecord<RecordType>(json),
    })),

  delete: <RecordType extends RaRecord = RaRecord>(
    resource: string,
    params: DeleteParams
  ) =>
    httpClient(`${apiUrl}/${resource}/${params.id}`, {
      method: 'DELETE',
    }).then(({ json }) => ({ data: toRaRecord<RecordType>(json) })),

  deleteMany: (resource: string, params: DeleteManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };
    return httpClient(`${apiUrl}/${resource}?${stringify(query)}`, {
      method: 'DELETE',
    }).then(() => ({
      data: params.ids,
    }));
  },
};
