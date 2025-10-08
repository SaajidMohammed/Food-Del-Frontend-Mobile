'use client';

import type { DataProvider } from '@refinedev/core';
import api from '@/lib/api';

export const dataProvider: DataProvider = {
  getList: async ({ resource }) => {
    const { data } = await api.get(`/${resource}`);
    const total = Array.isArray(data) ? data.length : 0;
    return { data, total };
  },
  getOne: async ({ resource, id }) => {
    const { data } = await api.get(`/${resource}/${id}`);
    return { data };
  },
  create: async ({ resource, variables }) => {
    const { data } = await api.post(`/${resource}`, variables);
    return { data };
  },
  update: async ({ resource, id, variables }) => {
    const { data } = await api.put(`/${resource}/${id}`, variables);
    return { data };
  },
  deleteOne: async ({ resource, id }) => {
    const { data } = await api.delete(`/${resource}/${id}`);
    return { data };
  },
  getApiUrl: () => process.env.NEXT_PUBLIC_API_URL ?? '',
};
